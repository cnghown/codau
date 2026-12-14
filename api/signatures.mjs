import { timingSafeEqual } from 'node:crypto';
import {
  backendReady,
  invitationId,
  readJsonBody,
  sendJson,
  supabaseRequest,
  queryString,
} from '../lib/supabase.mjs';

const TABLE = 'wedding_signatures';

function isAdminKeyValid(value) {
  const expected = process.env.SIGNATURE_ADMIN_KEY || '';
  if (!expected || typeof value !== 'string') return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(value);
  return a.length === b.length && timingSafeEqual(a, b);
}

function coordinate(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : fallback;
}

export default async function handler(req, res) {
  if (!backendReady()) {
    return sendJson(res, 503, {
      success: false,
      error: 'Chưa cấu hình nơi lưu chữ ký trên Vercel.',
    });
  }

  try {
    if (req.method === 'GET') {
      const url = new URL(req.url, 'https://vercel.invalid');
      const adminView = url.searchParams.get('scope') === 'admin';
      const userCard = url.searchParams.get('userCard') || '';
      const query = queryString({
        invitation_id: `eq.${invitationId()}`,
        ...(userCard ? { user_card: `eq.${userCard}` } : {}),
        select: 'id,user_card,signature,pos_x,pos_y,created_at',
        order: 'created_at.asc',
        limit: '300',
      });
      const result = await supabaseRequest(TABLE, { query });
      if (!result.ok) throw new Error('Database read failed');
      return sendJson(res, 200, await result.json());
    }

    if (req.method === 'DELETE') {
      const url = new URL(req.url, 'https://vercel.invalid');
      const id = String(url.searchParams.get('id') || '').trim();
      const userCard = String(url.searchParams.get('userCard') || '').trim().slice(0, 80);
      if (!id) return sendJson(res, 400, { success: false, error: 'Thiếu mã chữ ký cần xóa.' });
      const query = queryString({
        id: `eq.${id}`,
        invitation_id: `eq.${invitationId()}`,
        ...(userCard ? { user_card: `eq.${userCard}` } : {}),
      });
      const result = await supabaseRequest(TABLE, { method: 'DELETE', query });
      if (!result.ok) throw new Error('Database delete failed');
      return sendJson(res, 200, { success: true });
    }

    if (req.method !== 'POST') {
      return sendJson(res, 405, { success: false, error: 'Method not allowed.' });
    }

    const input = await readJsonBody(req);

    if (input.update_position) {
      if (!isAdminKeyValid(input.adminKey)) {
        return sendJson(res, 403, { success: false, error: 'Không có quyền chỉnh vị trí.' });
      }
      const query = queryString({
        id: `eq.${String(input.id || '')}`,
        invitation_id: `eq.${invitationId()}`,
      });
      const result = await supabaseRequest(TABLE, {
        method: 'PATCH',
        query,
        body: { pos_x: coordinate(input.pos_x, 5), pos_y: coordinate(input.pos_y, 5) },
      });
      if (!result.ok) throw new Error('Database update failed');
      return sendJson(res, 200, { success: true });
    }

    if (!input.signature && input.id) {
      if (!isAdminKeyValid(input.adminKey)) {
        return sendJson(res, 403, { success: false, error: 'Không có quyền xóa chữ ký.' });
      }
      const query = queryString({
        id: `eq.${String(input.id)}`,
        invitation_id: `eq.${invitationId()}`,
      });
      const result = await supabaseRequest(TABLE, { method: 'DELETE', query });
      if (!result.ok) throw new Error('Database delete failed');
      return sendJson(res, 200, { success: true });
    }

    const signature = String(input.signature || '');
    const userCard = String(input.userCard || '').trim().slice(0, 80);
    const validImage = /^data:image\/(?:png|webp);base64,[A-Za-z0-9+/]+={0,2}$/i.test(signature);
    if (!validImage || signature.length > 1_000_000 || !userCard) {
      return sendJson(res, 400, { success: false, error: 'Chữ ký không hợp lệ.' });
    }

    const result = await supabaseRequest(TABLE, {
      method: 'POST',
      body: [{
        invitation_id: invitationId(),
        user_card: userCard,
        signature,
        pos_x: coordinate(input.pos_x, 5),
        pos_y: coordinate(input.pos_y, 5),
      }],
    });
    if (!result.ok) throw new Error('Database write failed');
    const [row] = await result.json();
    return sendJson(res, 200, { success: true, id: row?.id || null });
  } catch {
    return sendJson(res, 502, {
      success: false,
      error: 'Chưa lưu được chữ ký. Vui lòng thử lại sau.',
    });
  }
}

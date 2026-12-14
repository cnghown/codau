import {
  backendReady,
  invitationId,
  readJsonBody,
  sendJson,
  supabaseRequest,
  queryString,
} from '../lib/supabase.mjs';

const TABLE = 'wedding_messages';

export default async function handler(req, res) {
  if (!backendReady()) {
    return sendJson(res, 503, {
      status: 'error',
      error: 'Chưa cấu hình nơi lưu lời nhắn trên Vercel.',
    });
  }

  try {
    if (req.method === 'GET') {
      const url = new URL(req.url, 'https://vercel.invalid');
      const adminView = url.searchParams.get('scope') === 'admin';
      const query = queryString({
        invitation_id: `eq.${invitationId()}`,
        ...(!adminView ? { visibility: 'eq.public' } : {}),
        select: 'id,name,message,reply,visibility,created_at',
        order: 'created_at.desc',
        limit: '100',
      });
      const result = await supabaseRequest(TABLE, { query });
      if (!result.ok) throw new Error('Database read failed');
      const data = await result.json();
      return sendJson(res, 200, { status: 'ok', data, messages: data });
    }

    if (req.method === 'DELETE') {
      const url = new URL(req.url, 'https://vercel.invalid');
      const id = String(url.searchParams.get('id') || '').trim();
      if (!id) return sendJson(res, 400, { status: 'error', error: 'Thiếu mã lời chúc cần xóa.' });
      const result = await supabaseRequest(TABLE, {
        method: 'DELETE',
        query: queryString({ id: `eq.${id}`, invitation_id: `eq.${invitationId()}` }),
      });
      if (!result.ok) throw new Error('Database delete failed');
      return sendJson(res, 200, { status: 'ok' });
    }

    if (req.method !== 'POST') {
      return sendJson(res, 405, { status: 'error', error: 'Method not allowed.' });
    }

    const input = await readJsonBody(req);
    const name = String(input.name || '').trim().slice(0, 100);
    const message = String(input.message || '').trim().slice(0, 1500);
    const visibilityValue = String(input.visibility || 'public').trim().toLowerCase();
    const visibility = ['private', 'hidden', 'hide', '0', 'false'].includes(visibilityValue)
      ? 'private'
      : 'public';

    if (!name || !message) {
      return sendJson(res, 400, { status: 'error', error: 'Vui lòng nhập tên và lời chúc.' });
    }

    const result = await supabaseRequest(TABLE, {
      method: 'POST',
      body: [{ invitation_id: invitationId(), name, message, visibility, reply: '' }],
    });
    if (!result.ok) throw new Error('Database write failed');
    return sendJson(res, 200, { status: 'ok' });
  } catch {
    return sendJson(res, 502, {
      status: 'error',
      error: 'Chưa gửi được lời chúc. Vui lòng thử lại sau.',
    });
  }
}

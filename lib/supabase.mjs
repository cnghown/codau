export function invitationId() {
  return String(process.env.INVITATION_ID || '').trim();
}

export function backendReady() {
  return Boolean(
    process.env.SUPABASE_URL &&
    (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY) &&
    invitationId(),
  );
}

export async function supabaseRequest(table, { method = 'GET', query = '', body } = {}) {
  const base = String(process.env.SUPABASE_URL || '').replace(/\/+$/, '');
  const url = `${base}/rest/v1/${table}${query ? `?${query}` : ''}`;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  const headers = {
    apikey: key,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  };
  if (!key.startsWith('sb_secret_')) headers.Authorization = `Bearer ${key}`;

  try {
    const response = await fetch(url, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: 'no-store',
    });
    if (!response.ok) {
      const error = await response.clone().json().catch(() => ({}));
      console.error('[supabase] REST request failed', {
        method,
        table,
        status: response.status,
        code: error.code || undefined,
        message: error.message || undefined,
      });
    }
    return response;
  } catch (error) {
    console.error('[supabase] REST request could not connect', {
      method,
      table,
      name: error?.name || 'Error',
      message: error?.message || 'Unknown connection error',
    });
    throw error;
  }
}

export function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.end(JSON.stringify(payload));
}

export async function readJsonBody(req) {
  if (Buffer.isBuffer(req.body)) {
    const raw = req.body.toString('utf8');
    return raw ? JSON.parse(raw) : {};
  }
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return req.body ? JSON.parse(req.body) : {};

  const chunks = [];
  for await (const chunk of req) chunks.push(Buffer.from(chunk));
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

export function queryString(values) {
  return new URLSearchParams(values).toString();
}

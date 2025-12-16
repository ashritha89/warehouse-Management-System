const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  let resp;
  try {
    resp = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (networkErr) {
    const err = new Error('Network error');
    err.body = { message: `Cannot connect to backend at ${BASE_URL} (${networkErr.message})` };
    throw err;
  }

  const text = await resp.text();
  let data;
  try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
  if (!resp.ok) {
    const err = new Error(data?.message || resp.statusText || 'API error');
    err.status = resp.status;
    err.body = data;
    throw err;
  }
  return data;
}

export async function signup(payload) {
  return request('/api/auth/signup', { method: 'POST', body: payload });
}
export async function login(payload) {
  return request('/api/auth/login', { method: 'POST', body: payload });
}
export async function getProfile(token) {
  // example protected call — backend needs a route to return profile
  return request('/api/auth/me', { method: 'GET', token });
}

export async function createInvoice(payload, token) {
  return request('/api/invoices', { method: 'POST', body: payload, token });
}

export async function listInvoices(token) {
  return request('/api/invoices', { method: 'GET', token });
}

export default { signup, login, getProfile };

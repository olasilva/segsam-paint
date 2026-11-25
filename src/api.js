const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export const assetUrl = (p) => (!p ? '' : /^https?:/.test(p) ? p : BASE + p);

const TOKEN_KEY = 'segsam_admin_token';
export const auth = {
  get: () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } },
  set: (t) => { try { localStorage.setItem(TOKEN_KEY, t); } catch { /* private mode */ } },
  clear: () => { try { localStorage.removeItem(TOKEN_KEY); } catch { /* private mode */ } },
};

async function request(path, { method = 'GET', body, form, protectedRoute = false } = {}) {
  const headers = {};
  if (protectedRoute) headers.Authorization = `Bearer ${auth.get() || ''}`;
  let payload;
  if (form) payload = form;
  else if (body) { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(body); }

  let res;
  try {
    res = await fetch(`${BASE}/api${path}`, { method, headers, body: payload });
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && protectedRoute) auth.clear();
    const err = new Error(data.error || 'Something went wrong.');
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  works: (query = '') => request(`/works${query}`),
  work: (id) => request(`/works/${id}`),
  createWork: (form) => request('/works', { method: 'POST', form, protectedRoute: true }),
  updateWork: (id, form) => request(`/works/${id}`, { method: 'PUT', form, protectedRoute: true }),
  deleteWork: (id) => request(`/works/${id}`, { method: 'DELETE', protectedRoute: true }),
  sendInquiry: (body) => request('/inquiries', { method: 'POST', body }),
  inquiries: () => request('/inquiries', { protectedRoute: true }),
  markInquiry: (id, read) => request(`/inquiries/${id}/read`, { method: 'PATCH', body: { read }, protectedRoute: true }),
  deleteInquiry: (id) => request(`/inquiries/${id}`, { method: 'DELETE', protectedRoute: true }),
  login: (email, password) => request('/auth/login', { method: 'POST', body: { email, password } }),
  me: () => request('/auth/me', { protectedRoute: true }),
};

// Shrinks phone photos before upload (saves data and time on mobile networks).
export async function compressImage(file, max = 2000, quality = 0.85) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', quality));
    if (!blob || (scale === 1 && blob.size >= file.size)) return file;
    return new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' });
  } catch {
    return file;
  }
}

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const formatMonth = (ym) => {
  if (!ym) return '';
  const d = new Date(`${ym}-01T00:00:00`);
  return isNaN(d) ? ym : d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
};

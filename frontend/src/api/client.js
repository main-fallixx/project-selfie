// src/api/client.js
// Use the live PHP host in production (for example https://api.example.com/api).
// Leave it empty only when the API is deployed under the same domain as the frontend.
const localXamppApi = 'http://localhost/selfiepetti/backend/api';
const API_BASE = (import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? localXamppApi : '/api')).replace(/\/$/, '');

function endpoint(path) {
  const [resource, query] = path.split('?');
  const file = resource.endsWith('.php') ? resource : `${resource}.php`;
  return `${API_BASE}/${file}${query ? `?${query}` : ''}`;
}

export async function apiGet(path) {
  const res = await fetch(endpoint(path), { credentials: 'include' });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function apiWrite(path, method, body) {
  const res = await fetch(endpoint(path), {
    method,
    credentials: 'include', // sends the PHP session cookie
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.error || `API error: ${res.status}`);
  }
  return res.json();
}

export async function apiUpload(folder, file) {
  const form = new FormData();
  form.append('folder', folder);
  form.append('file', file);
  const res = await fetch(endpoint('upload'), { method: 'POST', credentials: 'include', body: form });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.error || `Upload failed: ${res.status}`);
  }
  return res.json();
}

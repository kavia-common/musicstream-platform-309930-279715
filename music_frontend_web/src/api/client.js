/**
 * Minimal fetch wrapper for backend API.
 */

const API_BASE =
  process.env.REACT_APP_API_BASE ||
  process.env.REACT_APP_BACKEND_URL ||
  "http://localhost:3001";

function buildUrl(path) {
  if (path.startsWith("http")) return path;
  const base = API_BASE.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

// PUBLIC_INTERFACE
export async function apiRequest(path, { method = "GET", token, body, headers } = {}) {
  /** Make an API request returning parsed JSON (or null for 204). */
  const res = await fetch(buildUrl(path), {
    method,
    headers: {
      ...(body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(headers || {}),
    },
    body: body ? (body instanceof FormData ? body : JSON.stringify(body)) : undefined,
  });

  if (res.status === 204) return null;

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const msg = data?.detail || data?.error || `Request failed (${res.status})`;
    const err = new Error(msg);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

// PUBLIC_INTERFACE
export function getStreamUrl(songId) {
  /** Get absolute URL to stream a song. */
  return buildUrl(`/stream/${songId}`);
}

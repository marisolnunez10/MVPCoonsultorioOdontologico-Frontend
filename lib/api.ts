import { cookies } from "next/headers";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5004';
export const TOKEN_COOKIE = 'aurora_token';
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function getToken() {
  const c = await cookies();
  return c.get(TOKEN_COOKIE)?.value ?? null;
}

export async function apiFetch(path: string, init?: RequestInit) {
  const token = await getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers || {}),
    },
    cache: 'no-store',
  });
  return res;
}


export const getJson = apiFetch;

export async function postJson(path: string, body: unknown) {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      cache: 'no-store',
    });
    return res;
  } catch {
    return null;
  }
}

export async function errorMessage(res: Response | null, fallback: string) {
  if (!res) return fallback;
  try {
    const data = await res.json();
    return data?.message || data?.error || fallback;
  } catch {
    return fallback;
  }
}
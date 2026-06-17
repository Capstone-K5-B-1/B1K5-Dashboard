// src/services/user.ts
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface LoginResponse {
  message: string;
  customer_id: string;
  role: string;
  token: string;
}

export interface AuthUser {
  customer_id: string;
  role: string;
  token: string;
}

/**
 * Login menggunakan customer_id saja (passwordless).
 * Endpoint: POST /api/auth/login
 */
export async function loginByCustomerId(customerId: string): Promise<LoginResponse> {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customer_id: customerId }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error ?? "Login gagal");
  }

  return data as LoginResponse;
}

/**
 * Simpan session ke localStorage.
 */
export function saveSession(user: AuthUser, rememberMe: boolean = false): void {
  const storage = rememberMe ? localStorage : sessionStorage;
  storage.setItem("token", user.token);
  storage.setItem("customer_id", user.customer_id);
  storage.setItem("role", user.role);
}

/**
 * Ambil session dari localStorage atau sessionStorage.
 */
export function getSession(): AuthUser | null {
  const token =
    localStorage.getItem("token") ?? sessionStorage.getItem("token");
  const customer_id =
    localStorage.getItem("customer_id") ?? sessionStorage.getItem("customer_id");
  const role =
    localStorage.getItem("role") ?? sessionStorage.getItem("role");

  if (!token || !customer_id || !role) return null;
  return { token, customer_id, role };
}

/**
 * Hapus session (logout).
 */
export function clearSession(): void {
  ["token", "customer_id", "role"].forEach((key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
}

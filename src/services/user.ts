// src/services/user.ts
const API_URL = process.env.NEXT_PUBLIC_API_URL;

// ─── Auth Types ────────────────────────────────────────────────────────────────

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

// ─── User Types (sesuai userController.go) ────────────────────────────────────

export interface UserProfile {
  id: number;
  customer_id: string;
  email: string;
  username: string;
  full_name: string;
  role: string;
  created_at: string;
}

export interface UserWithSegmentProfile extends UserProfile {
  segment: string;
  confidence: number;
  assigned_at: string;
}

export interface UsersWithSegmentsResponse {
  message: string;
  total: number;
  users: UserWithSegmentProfile[];
}

export interface RecommendationItem {
  id: number;
  feature: string;
  reason: string;
  priority: number;
}

export interface UserSegment {
  id: number;
  name: string;
  description: string;
  confidence: number;
  assigned_at: string;
  recommendations: RecommendationItem[];
}

export interface UserSegmentResponse {
  message: string;
  customer_id: string;
  segments: UserSegment[];
}

// ─── Auth Functions ────────────────────────────────────────────────────────────

/**
 * Login passwordless menggunakan customer_id.
 * POST /api/auth/login
 */
export async function loginByCustomerId(customerId: string): Promise<LoginResponse> {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customer_id: customerId }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Login gagal");
  return data as LoginResponse;
}

// ─── User Functions ────────────────────────────────────────────────────────────

/**
 * Ambil semua user (admin only).
 * GET /api/users/
 */
export async function getAllUsers(token: string): Promise<UserProfile[]> {
  const res = await fetch(`${API_URL}/api/users/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Gagal mengambil daftar user");
  return data.users as UserProfile[];
}

/**
 * Ambil semua user beserta segment aktif mereka (admin only).
 * GET /api/users/with-segments
 */
export async function getAllUsersWithSegments(token: string): Promise<UsersWithSegmentsResponse> {
  const res = await fetch(`${API_URL}/api/users/with-segments`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Gagal mengambil daftar user dengan segment");
  return data as UsersWithSegmentsResponse;
}

/**
 * Ambil profil satu user berdasarkan ID atau customer_id.
 * GET /api/users/:id
 * Catatan: backend hanya mengembalikan email, username, role, created_at
 */
export async function getUserById(
  token: string,
  id: string
): Promise<Partial<UserProfile>> {
  const res = await fetch(`${API_URL}/api/users/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "User tidak ditemukan");
  return data as Partial<UserProfile>;
}

/**
 * Ambil segmentasi user berdasarkan ID atau customer_id.
 * GET /api/users/:id/segment
 */
export async function getUserSegment(
  token: string,
  id: string
): Promise<UserSegmentResponse> {
  const res = await fetch(`${API_URL}/api/users/${id}/segment`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Segment tidak ditemukan");
  return data as UserSegmentResponse;
}

/**
 * Trigger prediksi ulang segment user (admin only).
 * POST /api/users/:id/segment/predict
 */
export async function predictUserSegment(
  token: string,
  id: string
): Promise<unknown> {
  const res = await fetch(`${API_URL}/api/users/${id}/segment/predict`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Gagal prediksi segment");
  return data;
}

// ─── Session Helpers ───────────────────────────────────────────────────────────

export function saveSession(user: AuthUser, rememberMe = false): void {
  const storage = rememberMe ? localStorage : sessionStorage;
  storage.setItem("token", user.token);
  storage.setItem("customer_id", user.customer_id);
  storage.setItem("role", user.role);
}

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

export function clearSession(): void {
  ["token", "customer_id", "role"].forEach((key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
}

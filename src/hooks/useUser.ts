// src/hooks/useUser.ts
"use client";

import { useState, useCallback } from "react";
import {
  loginByCustomerId,
  saveSession,
  clearSession,
  getSession,
  getAllUsers,
  getAllUsersWithSegments,
  getUserById,
  getUserSegment,
  predictUserSegment,
  type AuthUser,
  type UserProfile,
  type UserWithSegmentProfile,
  type UsersWithSegmentsResponse,
  type UserSegmentResponse,
} from "../services/user";

interface UseUserReturn {
  // Auth state
  user: AuthUser | null;
  loading: boolean;
  error: string | null;

  // Auth actions
  login: (customerId: string, rememberMe?: boolean) => Promise<AuthUser>;
  logout: () => void;

  // User data actions
  fetchAllUsers: () => Promise<UserProfile[]>;
  fetchAllUsersWithSegments: () => Promise<UsersWithSegmentsResponse>;
  fetchUserById: (id: string) => Promise<Partial<UserProfile>>;
  fetchUserSegment: (id: string) => Promise<UserSegmentResponse>;
  triggerSegmentPredict: (id: string) => Promise<unknown>;
}

export function useUser(): UseUserReturn {
  const [user, setUser] = useState<AuthUser | null>(() => {
    if (typeof window === "undefined") return null;
    return getSession();
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ─── Auth ────────────────────────────────────────────────────────────────────

  const login = async (customerId: string, rememberMe = false): Promise<AuthUser> => {
    setLoading(true);
    setError(null);
    try {
      const response = await loginByCustomerId(customerId);
      const authUser: AuthUser = {
        customer_id: response.customer_id,
        role: response.role,
        token: response.token,
      };
      saveSession(authUser, rememberMe);
      setUser(authUser);
      return authUser;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Login gagal";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearSession();
    setUser(null);
  };

  // ─── Helper: ambil token dari session ───────────────────────────────────────

  const getToken = (): string => {
    const session = getSession();
    if (!session?.token) throw new Error("Sesi tidak ditemukan. Silakan login ulang.");
    return session.token;
  };

  // ─── User Data ───────────────────────────────────────────────────────────────

  /** GET /api/users/ — admin only */
  const fetchAllUsers = useCallback(async (): Promise<UserProfile[]> => {
    return getAllUsers(getToken());
  }, []);

  /** GET /api/users/with-segments — admin only */
  const fetchAllUsersWithSegments = useCallback(async (): Promise<UsersWithSegmentsResponse> => {
    return getAllUsersWithSegments(getToken());
  }, []);

  /** GET /api/users/:id — admin atau diri sendiri */
  const fetchUserById = useCallback(async (id: string): Promise<Partial<UserProfile>> => {
    return getUserById(getToken(), id);
  }, []);

  /** GET /api/users/:id/segment — admin atau diri sendiri */
  const fetchUserSegment = useCallback(async (id: string): Promise<UserSegmentResponse> => {
    return getUserSegment(getToken(), id);
  }, []);

  /** POST /api/users/:id/segment/predict — admin atau diri sendiri */
  const triggerSegmentPredict = useCallback(async (id: string): Promise<unknown> => {
    return predictUserSegment(getToken(), id);
  }, []);

  return {
    user,
    loading,
    error,
    login,
    logout,
    fetchAllUsers,
    fetchAllUsersWithSegments,
    fetchUserById,
    fetchUserSegment,
    triggerSegmentPredict,
  };
}

// src/hooks/useUser.ts
"use client";

import { useState } from "react";
import { loginByCustomerId, saveSession, clearSession, getSession, type AuthUser } from "../services/user";

interface UseUserReturn {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
  login: (customerId: string, rememberMe?: boolean) => Promise<AuthUser>;
  logout: () => void;
}

export function useUser(): UseUserReturn {
  const [user, setUser] = useState<AuthUser | null>(() => {
    if (typeof window === "undefined") return null;
    return getSession();
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

  return { user, loading, error, login, logout };
}

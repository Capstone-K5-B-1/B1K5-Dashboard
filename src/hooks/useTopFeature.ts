// src/hooks/useTopFeature.ts
"use client";

import { useEffect, useState, useCallback } from "react";
import { getTopFeatures, type TopFeatureItem } from "../services/dashboard";
import { getSession } from "../services/user";

interface UseTopFeatureReturn {
  features: TopFeatureItem[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useTopFeature(): UseTopFeatureReturn {
  const [features, setFeatures] = useState<TopFeatureItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const session = getSession();
      if (!session?.token) throw new Error("Sesi tidak ditemukan. Silakan login ulang.");

      const response = await getTopFeatures(session.token);
      setFeatures(response.data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Gagal memuat top fitur";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { features, loading, error, refetch: fetchData };
}

// src/hooks/useTopFeature.ts
"use client";

import useSWR from "swr";
import { getTopFeatures, type TopFeatureItem } from "../services/dashboard";
import { getSession } from "../services/user";

interface UseTopFeatureReturn {
  features: TopFeatureItem[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

const fetcher = async ([_key, token]: [string, string]) => {
  const response = await getTopFeatures(token);
  return response.data;
};

export function useTopFeature(): UseTopFeatureReturn {
  const session = typeof window !== "undefined" ? getSession() : null;

  const { data, error, isLoading, mutate } = useSWR(
    session?.token ? ["topFeatures", session.token] : null,
    fetcher,
    { refreshInterval: 2000 } 
  );

  return {
    features: data || [],
    loading: isLoading,
    error: error ? (error instanceof Error ? error.message : "Gagal memuat top fitur") : null,
    refetch: () => mutate(),
  };
}

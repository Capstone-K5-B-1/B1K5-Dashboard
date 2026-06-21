// src/hooks/useMetric.ts
"use client";

import useSWR from "swr";
import { getDashboardMetrics, type DashboardMetricsData } from "../services/dashboard";
import { getSession } from "../services/user";

// Shape yang dibutuhkan oleh komponen <MetricCard />
export interface MetricCardData {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
}

interface UseMetricReturn {
  metrics: MetricCardData[];
  raw: DashboardMetricsData | null;
  loading: boolean;
  error: string | null;
  refetch: (segment?: string) => void;
}

// ─── Helpers ───────────────────────────────────────────────────────────────────

function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}

function formatNumber(value: number): string {
  return Math.round(value).toLocaleString("id-ID");
}

function formatChange(changeRate: number): string {
  const sign = changeRate >= 0 ? "+" : "";
  return `${sign}${changeRate.toFixed(1)}% vs minggu lalu`;
}

/**
 * Transform data dari backend → array MetricCardData untuk <MetricCard />.
 * Menghasilkan 3 kartu: CTR, Conversion Rate, Total Clicks.
 */
function transformToMetricCards(data: DashboardMetricsData): MetricCardData[] {
  return [
    {
      title: "CTR (Click-Through Rate)",
      value: formatPercent(data.ctr.value),
      change: formatChange(data.ctr.change_rate),
      isPositive: data.ctr.change_rate >= 0,
    },
    {
      title: "Conversion Rate",
      value: formatPercent(data.conversion_rate.value),
      change: formatChange(data.conversion_rate.change_rate),
      isPositive: data.conversion_rate.change_rate >= 0,
    },
    {
      title: "Total Klik",
      value: formatNumber(data.total_clicks.value),
      change: formatChange(data.total_clicks.change_rate),
      isPositive: data.total_clicks.change_rate >= 0,
    },
  ];
}

// ─── Hook ──────────────────────────────────────────────────────────────────────

const fetcher = async ([_key, token, segment]: [string, string, string | undefined]) => {
  const response = await getDashboardMetrics(token, segment);
  return response.data;
};

export function useMetric(initialSegment?: string): UseMetricReturn {
  const session = typeof window !== "undefined" ? getSession() : null;

  const { data, error, isLoading, mutate } = useSWR(
    session?.token ? ["dashboardMetrics", session.token, initialSegment] : null,
    fetcher,
    { refreshInterval: 2000 }
  );

  const metrics = data ? transformToMetricCards(data) : [];

  return {
    metrics,
    raw: data || null,
    loading: isLoading,
    error: error ? (error instanceof Error ? error.message : "Gagal memuat metrik") : null,
    refetch: () => mutate(),
  };
}

// src/hooks/useMetric.ts
"use client";

import { useEffect, useState, useCallback } from "react";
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

export function useMetric(initialSegment?: string): UseMetricReturn {
  const [metrics, setMetrics] = useState<MetricCardData[]>([]);
  const [raw, setRaw] = useState<DashboardMetricsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMetrics = useCallback(async (segment?: string) => {
    setLoading(true);
    setError(null);
    try {
      const session = getSession();
      if (!session?.token) throw new Error("Sesi tidak ditemukan. Silakan login ulang.");

      const response = await getDashboardMetrics(session.token, segment);
      setRaw(response.data);
      setMetrics(transformToMetricCards(response.data));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Gagal memuat metrik";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMetrics(initialSegment);
  }, [fetchMetrics, initialSegment]);

  return { metrics, raw, loading, error, refetch: fetchMetrics };
}

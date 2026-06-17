// src/hooks/useWeeklyClicksChart.ts
"use client";

import { useEffect, useState, useCallback } from "react";
import { getWeeklyClicksChart, type DailyClicksData } from "../services/dashboard";
import { getSession } from "../services/user";

export interface ChartBarItem {
  day: string;
  clicks: number;
}

interface UseWeeklyClicksChartReturn {
  data: ChartBarItem[];
  period: string;
  maxClicks: number;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

function transformToChartItems(raw: DailyClicksData): ChartBarItem[] {
  return raw.labels.map((label, i) => ({
    day: label,
    clicks: raw.values[i] ?? 0,
  }));
}

export function useWeeklyClicksChart(): UseWeeklyClicksChartReturn {
  const [data, setData] = useState<ChartBarItem[]>([]);
  const [period, setPeriod] = useState("");
  const [maxClicks, setMaxClicks] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const session = getSession();
      if (!session?.token) throw new Error("Sesi tidak ditemukan. Silakan login ulang.");

      const response = await getWeeklyClicksChart(session.token);
      const items = transformToChartItems(response.data);
      setData(items);
      setPeriod(response.data.period);
      // Hitung max untuk skala bar chart
      const max = Math.max(...items.map((d) => d.clicks), 1);
      setMaxClicks(max);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Gagal memuat chart";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, period, maxClicks, loading, error, refetch: fetchData };
}

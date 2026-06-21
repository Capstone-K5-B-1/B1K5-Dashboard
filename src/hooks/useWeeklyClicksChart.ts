// src/hooks/useWeeklyClicksChart.ts
"use client";

import useSWR from "swr";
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

const fetcher = async ([_key, token]: [string, string]) => {
  const response = await getWeeklyClicksChart(token);
  return response.data;
};

export function useWeeklyClicksChart(): UseWeeklyClicksChartReturn {
  const session = typeof window !== "undefined" ? getSession() : null;

  const { data: rawData, error, isLoading, mutate } = useSWR(
    session?.token ? ["weeklyClicks", session.token] : null,
    fetcher,
    { refreshInterval: 2000 } 
  );

  const data = rawData ? transformToChartItems(rawData) : [];
  const maxClicks = rawData ? Math.max(...data.map((d) => d.clicks), 1) : 1;
  const period = rawData ? rawData.period : "";

  return {
    data,
    period,
    maxClicks,
    loading: isLoading,
    error: error ? (error instanceof Error ? error.message : "Gagal memuat chart") : null,
    refetch: () => mutate(),
  };
}

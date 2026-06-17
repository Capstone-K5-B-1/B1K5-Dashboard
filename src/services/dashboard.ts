// src/services/dashboard.ts
const API_URL = process.env.NEXT_PUBLIC_API_URL;

// ─── Types ─────────────────────────────────────────────────────────────────────

export interface MetricWithChange {
  value: number;
  last_week: number;
  change_rate: number; // persen, positif = naik, negatif = turun
}

export interface DashboardMetricsData {
  ctr: MetricWithChange;
  conversion_rate: MetricWithChange;
  total_clicks: MetricWithChange;
  segment?: string;
}

export interface DashboardMetricsResponse {
  message: string;
  data: DashboardMetricsData;
}

export interface DailyClicksData {
  labels: string[]; // ["Senin", "Selasa", ...]
  values: number[];
  period: string;
}

export interface DailyClicksResponse {
  message: string;
  data: DailyClicksData;
}

export interface TopFeatureItem {
  rank: number;
  feature: string;
  total_clicks: number;
}

export interface TopFeaturesResponse {
  message: string;
  data: TopFeatureItem[];
}

// ─── API Functions ──────────────────────────────────────────────────────────────

export async function getDashboardPerformance(token: string) {
  const res = await fetch(`${API_URL}/api/dashboard/performance`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Gagal fetch performance");
  return res.json();
}

export async function getDashboardEngagement(token: string) {
  const res = await fetch(`${API_URL}/api/dashboard/engagement`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Gagal fetch engagement");
  return res.json();
}

/**
 * GET /api/dashboard/metrics?segment=<name>
 * @param segment Nama segment (opsional). Kosong = semua segment.
 */
export async function getDashboardMetrics(
  token: string,
  segment?: string
): Promise<DashboardMetricsResponse> {
  const url = new URL(`${API_URL}/api/dashboard/metrics`);
  if (segment) url.searchParams.set("segment", segment);

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Gagal fetch metrics");
  return res.json();
}

export async function getWeeklyClicksChart(
  token: string
): Promise<DailyClicksResponse> {
  const res = await fetch(`${API_URL}/api/dashboard/clicks-chart`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Gagal fetch weekly clicks chart");
  return res.json();
}

export async function getTopFeatures(
  token: string
): Promise<TopFeaturesResponse> {
  const res = await fetch(`${API_URL}/api/dashboard/top-features`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Gagal fetch top features");
  return res.json();
}

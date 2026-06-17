// src/hooks/useDashboard.ts
import { useEffect, useState } from "react";
import { getDashboardPerformance, getDashboardEngagement } from "../services/dashboard";

export function useDashboard(token: string) {
  const [performance, setPerformance] = useState(null);
  const [engagement, setEngagement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    Promise.all([
      getDashboardPerformance(token),
      getDashboardEngagement(token),
    ])
      .then(([perf, eng]) => {
        setPerformance(perf);
        setEngagement(eng);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [token]);

  return { performance, engagement, loading, error };
}

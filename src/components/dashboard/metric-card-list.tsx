"use client";

import React from "react";
import MetricCard from "./metric-card";
import { useMetric } from "@/src/hooks/useMetric";
import { Card, CardContent } from "@/src/components/ui/Card";

// ─── Skeleton ──────────────────────────────────────────────────────────────────
function MetricCardSkeleton() {
  return (
    <Card className="shadow-sm border-none">
      <CardContent className="p-4 flex flex-col items-start gap-2">
        <div className="h-3 w-32 rounded-full bg-muted-foreground/20 animate-pulse" />
        <div className="h-9 w-24 rounded-lg bg-muted-foreground/20 animate-pulse" />
        <div className="h-5 w-40 rounded-full bg-muted-foreground/10 animate-pulse" />
      </CardContent>
    </Card>
  );
}

// ─── MetricCardList ────────────────────────────────────────────────────────────
interface MetricCardListProps {
  /** Filter per segment (opsional). Kosong = semua segment. */
  segment?: string;
}

export default function MetricCardList({ segment }: MetricCardListProps) {
  const { metrics, loading, error } = useMetric(segment);

  if (loading) {
    return (
      <>
        <MetricCardSkeleton />
        <MetricCardSkeleton />
        <MetricCardSkeleton />
      </>
    );
  }

  if (error) {
    return (
      <div className="col-span-3 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
        ⚠️ Gagal memuat metrik: {error}
      </div>
    );
  }

  return (
    <>
      {metrics.map((m) => (
        <MetricCard
          key={m.title}
          title={m.title}
          value={m.value}
          change={m.change}
          isPositive={m.isPositive}
        />
      ))}
    </>
  );
}

"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/src/components/ui/Card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useMetric } from "@/src/hooks/useMetric";

// Segment names harus sama persis dengan yang ada di database
const SEGMENTS = ["Digital Spender", "Bill Payer", "Investor", "Low Activity"] as const;
type Segment = typeof SEGMENTS[number];

// ─── Skeleton ──────────────────────────────────────────────────────────────────
function MetricSkeleton() {
  return (
    <Card className="shadow-sm border-none">
      <CardContent className="p-4 flex flex-col items-start gap-2">
        <div className="h-3 w-28 rounded-full bg-muted-foreground/20 animate-pulse" />
        <div className="h-9 w-20 rounded-lg bg-muted-foreground/20 animate-pulse" />
        <div className="h-5 w-36 rounded-full bg-muted-foreground/10 animate-pulse" />
      </CardContent>
    </Card>
  );
}

// ─── SegmenNasabah ─────────────────────────────────────────────────────────────
export default function SegmenNasabah() {
  const [activeSegment, setActiveSegment] = useState<Segment>("Digital Spender");

  // Tiap kali activeSegment berubah, useMetric otomatis re-fetch ke backend
  // dengan query ?segment=<activeSegment>
  const { metrics, loading, error, refetch } = useMetric(activeSegment);

  const handleSegmentChange = (seg: Segment) => {
    setActiveSegment(seg);
  };

  return (
    <div className="w-full flex flex-col gap-5">
      <h2 className="text-lg font-bold text-foreground">Per Segmen Nasabah</h2>

      {/* Filter Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {SEGMENTS.map((seg) => (
          <button
            key={seg}
            onClick={() => handleSegmentChange(seg)}
            disabled={loading}
            className={`w-full px-4 py-4 rounded-sm text-sm font-normal border transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
              activeSegment === seg
                ? "bg-primary text-white border-primary shadow-sm"
                : "bg-card text-foreground border-border hover:border-primary/50 hover:text-primary"
            }`}
          >
            {seg}
          </button>
        ))}
      </div>

      {/* Error state */}
      {error && !loading && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive flex items-center justify-between gap-2">
          <span>⚠️ Gagal memuat data segmen: {error}</span>
          <button
            onClick={() => refetch(activeSegment)}
            className="text-xs underline hover:no-underline shrink-0"
          >
            Coba lagi
          </button>
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {loading ? (
          <>
            <MetricSkeleton />
            <MetricSkeleton />
            <MetricSkeleton />
          </>
        ) : (
          metrics.map((metric) => (
            <Card key={metric.title} className="shadow-sm border-none">
              <CardContent className="p-4 flex flex-col items-start gap-2">
                <span className="text-xs font-medium text-muted-foreground tracking-wider">
                  {metric.title}
                </span>
                <span className="text-3xl font-bold tracking-tight text-foreground">
                  {metric.value}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-primary/10 text-primary rounded-full px-2.5 py-0.5 select-none">
                  {metric.isPositive ? (
                    <TrendingUp className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={3} />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={3} />
                  )}
                  {metric.change}
                </span>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

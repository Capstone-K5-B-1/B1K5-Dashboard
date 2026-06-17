"use client";

import React from "react";
import { useTopFeature } from "@/src/hooks/useTopFeature";

// ─── Skeleton ──────────────────────────────────────────────────────────────────
function TopFiturSkeleton() {
  return (
    <div className="w-full flex flex-col gap-4">
      <div className="h-6 w-44 rounded-md bg-muted-foreground/20 animate-pulse" />
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 w-full bg-card border border-border p-4 rounded-xl">
          <div className="w-12 h-12 rounded-full bg-muted-foreground/20 animate-pulse shrink-0" />
          <div className="flex flex-col gap-2 flex-1">
            <div className="h-4 w-40 rounded-md bg-muted-foreground/20 animate-pulse" />
            <div className="h-3 w-28 rounded-md bg-muted-foreground/10 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── TopFitur ─────────────────────────────────────────────────────────────────
export default function TopFitur() {
  const { features, loading, error } = useTopFeature();

  if (loading) return <TopFiturSkeleton />;

  if (error) {
    return (
      <div className="w-full rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
        ⚠️ Gagal memuat top fitur: {error}
      </div>
    );
  }

  if (features.length === 0) {
    return (
      <div className="w-full flex flex-col gap-4">
        <h2 className="text-lg font-bold text-foreground">Top 3 Fitur Terpopuler</h2>
        <p className="text-sm text-muted-foreground">Belum ada data klik fitur minggu ini.</p>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-4">
      <h2 className="text-lg font-bold text-foreground">Top 3 Fitur Terpopuler</h2>

      {features.map((feature) => (
        <div
          key={feature.rank}
          className="flex items-center gap-4 w-full bg-card border border-border p-4 rounded-xl shadow-xs hover:shadow-md transition-shadow"
        >
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl shrink-0">
            {feature.rank}
          </div>
          <div className="flex flex-col gap-0.5 flex-1 min-w-0">
            <span className="font-semibold text-foreground text-sm truncate">{feature.feature}</span>
            <span className="text-xs text-muted-foreground">
              {feature.total_clicks.toLocaleString("id-ID")} total klik
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

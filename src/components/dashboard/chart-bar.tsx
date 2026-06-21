"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { useWeeklyClicksChart } from "@/src/hooks/useWeeklyClicksChart";

// ─── Skeleton ──────────────────────────────────────────────────────────────────
function ChartBarSkeleton() {
  return (
    <Card className="shadow-xs w-full h-full flex flex-col">
      <CardHeader>
        <div className="h-5 w-48 rounded-md bg-muted-foreground/20 animate-pulse" />
        <div className="h-3 w-32 rounded-md bg-muted-foreground/10 animate-pulse mt-1" />
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <div className="flex items-end justify-around gap-2 h-[250px]">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md bg-muted-foreground/10 animate-pulse"
              style={{ height: `${30 + Math.random() * 60}%` }}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// ─── ChartBar ─────────────────────────────────────────────────────────────────
export default function ChartBar() {
  const { data, period, maxClicks, loading, error } = useWeeklyClicksChart();

  if (loading) return <ChartBarSkeleton />;

  if (error) {
    return (
      <Card className="shadow-xs w-full">
        <CardContent className="p-6">
          <p className="text-sm text-destructive">⚠️ {error}</p>
        </CardContent>
      </Card>
    );
  }

  // Skala Y-axis: minimal 100, bertambah 50 jika maxClicks melebihi batas
  let yMax = 50;
  if (maxClicks > 50) {
    yMax = 50 + Math.ceil((maxClicks - 50) / 50) * 50;
  }

  // ySteps = 5 agar label yAxis (yMax / 5) selalu kelipatan 10
  const ySteps = 5;
  const yAxisLabels = Array.from({ length: ySteps + 1 }, (_, i) => {
    const val = (yMax / ySteps) * (ySteps - i);
    return val >= 1000 ? `${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1)}k` : val.toString();
  });

  return (
    <Card className="shadow-xs w-full h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Total Clicks per Hari</CardTitle>
        <CardDescription>{period || "Senin - Minggu (minggu ini)"}</CardDescription>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <div className="flex flex-col h-full min-h-[250px] w-full">
          <div className="flex flex-1 w-full relative">
            {/* Y-axis */}
            <div className="relative w-10 pr-2 sm:pr-3 h-full text-[10px] sm:text-sm text-black font-bold shrink-0">
              {yAxisLabels.map((label, idx) => (
                <span
                  key={idx}
                  className="absolute right-2 sm:-right-3 -translate-y-1/2"
                  style={{ top: `${(idx / ySteps) * 100}%` }}
                >
                  {label}
                </span>
              ))}
            </div>

            {/* Chart Area */}
            <div className="flex-1 relative border-b border-border flex items-end justify-around px-1 sm:px-4 pb-0 h-full">
              {/* Grid lines (horizontal) */}
              <div className="absolute inset-0 pointer-events-none">
                {yAxisLabels.map((_, idx) => (
                  <div
                    key={idx}
                    className="absolute w-full border-t border-border/60 border-dashed"
                    style={{ top: `${(idx / ySteps) * 100}%` }}
                  />
                ))}
              </div>

              {/* Bars */}
              {data.map((item, idx) => {
                const heightPercent = yMax > 0 ? (item.clicks / yMax) * 100 : 0;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-end w-full h-full group relative z-10 px-1 sm:px-3"
                  >
                    <div
                      className="w-full max-w-[120px] bg-primary/30 rounded-t-sm sm:rounded-t-md transition-all duration-500 group-hover:bg-primary relative cursor-pointer"
                      style={{ height: `${heightPercent}%` }}
                    >
                      {/* Tooltip on hover */}
                      <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs py-1.5 px-2.5 rounded-md pointer-events-none transition-all duration-200 whitespace-nowrap shadow-lg scale-95 group-hover:scale-100 font-semibold z-50">
                        {item.clicks.toLocaleString("id-ID")}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* X-axis labels */}
          <div className="flex w-full pl-8 mt-3">
            <div className="flex-1 flex justify-around px-1 sm:px-4">
              {data.map((item, idx) => (
                <div key={idx} className="flex-1 text-center text-[10px] sm:text-xs text-muted-foreground font-medium">
                  <span className="hidden sm:inline">{item.day}</span>
                  <span className="inline sm:hidden">{item.day.slice(0, 3)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

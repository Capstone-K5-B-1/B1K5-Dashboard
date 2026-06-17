"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/src/components/ui/Card";
import { TrendingUp, TrendingDown } from "lucide-react";

type Segment = "Digital Spender" | "Bill Payer" | "Investor" | "Low Activity";

interface SegmentMetric {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
}

const segmentData: Record<Segment, SegmentMetric[]> = {
  "Digital Spender": [
    { title: "TOTAL NASABAH", value: "12,480", change: "+8.2% dari minggu lalu", isPositive: true },
    { title: "TOTAL TRANSAKSI", value: "Rp 4.3M", change: "+12.5% dari minggu lalu", isPositive: true },
    { title: "RATA-RATA KLIK/HARI", value: "3,210", change: "+5.1% dari minggu lalu", isPositive: true },
  ],
  "Bill Payer": [
    { title: "TOTAL NASABAH", value: "8,140", change: "+2.3% dari minggu lalu", isPositive: true },
    { title: "TOTAL TRANSAKSI", value: "Rp 1.9M", change: "-1.4% dari minggu lalu", isPositive: false },
    { title: "RATA-RATA KLIK/HARI", value: "1,850", change: "+0.8% dari minggu lalu", isPositive: true },
  ],
  "Investor": [
    { title: "TOTAL NASABAH", value: "3,720", change: "+15.0% dari minggu lalu", isPositive: true },
    { title: "TOTAL TRANSAKSI", value: "Rp 9.7M", change: "+22.3% dari minggu lalu", isPositive: true },
    { title: "RATA-RATA KLIK/HARI", value: "980", change: "-3.2% dari minggu lalu", isPositive: false },
  ],
  "Low Activity": [
    { title: "TOTAL NASABAH", value: "21,300", change: "-4.5% dari minggu lalu", isPositive: false },
    { title: "TOTAL TRANSAKSI", value: "Rp 450K", change: "-8.1% dari minggu lalu", isPositive: false },
    { title: "RATA-RATA KLIK/HARI", value: "210", change: "-6.7% dari minggu lalu", isPositive: false },
  ],
};

const segments: Segment[] = ["Digital Spender", "Bill Payer", "Investor", "Low Activity"];

export default function SegmenNasabah() {
  const [activeSegment, setActiveSegment] = useState<Segment>("Digital Spender");
  const metrics = segmentData[activeSegment];

  return (
    <div className="w-full flex flex-col gap-5">
      <h2 className="text-lg font-bold text-foreground">Per Segmen Nasabah</h2>

      {/* Filter Buttons */}
      <div className="grid grid-cols-4 gap-2">
        {segments.map((seg) => (
          <button
            key={seg}
            onClick={() => setActiveSegment(seg)}
            className={`w-full px-4 py-4 rounded-sm text-sm font-normal border transition-all duration-200 cursor-pointer ${
              activeSegment === seg
                ? "bg-primary text-white border-primary shadow-sm"
                : "bg-card text-foreground border-border hover:border-primary/50 hover:text-primary"
            }`}
          >
            {seg}
          </button>
        ))}
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {metrics.map((metric, i) => (
          <Card key={i} className="shadow-sm border-none">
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
        ))}
      </div>
    </div>
  );
}

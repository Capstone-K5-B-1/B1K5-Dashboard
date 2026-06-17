"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import MetricCardList from "@/src/components/dashboard/metric-card-list";
import ChartBar from "@/src/components/dashboard/chart-bar";
import TopFitur from "@/src/components/dashboard/top-fitur";
import SegmenNasabah from "@/src/components/dashboard/segmen-nasabah";

export default function DashboardPage() {

  return (
    <div className="space-y-6">

      {/* Stats Cards Grid — data dari backend */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCardList />
      </div>

      {/* Chart & Top Features Section */}
      <div className="grid grid-cols-1 gap-6 mt-6">
        <ChartBar />
        <TopFitur />
        <SegmenNasabah />
      </div>
    </div>
  );
}

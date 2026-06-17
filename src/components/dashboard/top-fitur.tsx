"use client";

import React from "react";

export default function TopFitur() {
  const topFeatures = [
    { id: 1, name: "Manajemen Pengguna", clicks: "1,245" },
    { id: 2, name: "Laporan Aktivitas", clicks: "982" },
    { id: 3, name: "Pengaturan Sistem", clicks: "743" },
  ];

  return (
    <div className="w-full flex flex-col gap-4">
      <h2 className="text-lg font-bold text-foreground">Top 3 fitur Terpopuler</h2>

      {topFeatures.map((feature, idx) => (
        <div key={idx} className="flex items-center gap-4 w-full bg-card border border-border p-4 rounded-xl shadow-xs hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl shrink-0">
            {feature.id}
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-semibold text-foreground text-sm">{feature.name}</span>
            <span className="text-xs text-muted-foreground">{feature.clicks} total klik minggu ini</span>
          </div>
        </div>
      ))}
    </div>
  );
}

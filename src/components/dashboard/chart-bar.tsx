"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";

export default function ChartBar() {
  // Sample data simulating weekly clicks
  const data = [
    { day: "Senin", clicks: 1250 },
    { day: "Selasa", clicks: 2100 },
    { day: "Rabu", clicks: 900 },
    { day: "Kamis", clicks: 3100 },
    { day: "Jumat", clicks: 2850 },
    { day: "Sabtu", clicks: 3950 },
    { day: "Minggu", clicks: 1800 },
  ];

  const maxClicks = 4000;
  const yAxisLabels = ["4.0k", "3.0k", "2.0k", "1.0k", "0.0k"];

  return (
    <Card className="shadow-xs w-full h-full flex flex-col">
      <CardHeader className="">
        <CardTitle className="text-lg font-bold">Total Clicks per Hari</CardTitle>
        <CardDescription>Senin - Minggu (minggu ini)</CardDescription>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <div className="flex flex-col h-full min-h-[250px] w-full">
          <div className="flex flex-1 w-full relative">
            {/* Y-axis */}
            <div className="relative w-8 pr-2 sm:pr-3 h-full text-[10px] sm:text-sm text-black font-bold shrink-0">
              {yAxisLabels.map((label, idx) => (
                <span 
                  key={idx} 
                  className="absolute right-2 sm:-right-3 -translate-y-1/2"
                  style={{ top: `${(idx / 4) * 100}%` }}
                >
                  {label}
                </span>
              ))}
            </div>

            {/* Chart Area */}
            <div className="flex-1 relative  border-b border-border flex items-end justify-around px-1 sm:px-4 pb-0 h-full">
              {/* Grid lines (horizontal) */}
              <div className="absolute inset-0 pointer-events-none">
                {yAxisLabels.map((_, idx) => (
                  <div 
                    key={idx} 
                    className="absolute w-full border-t border-border/60 border-dashed" 
                    style={{ top: `${(idx / 4) * 100}%` }}
                  />
                ))}
              </div>

              {/* Bars */}
              {data.map((item, idx) => {
                const heightPercent = (item.clicks / maxClicks) * 100;
                return (
                  <div key={idx} className="flex flex-col items-center justify-end w-full h-full group relative z-10 px-1 sm:px-3">
                    <div 
                      className="w-full max-w-[120px] bg-primary/30 rounded-t-sm sm:rounded-t-md transition-colors duration-300 group-hover:bg-primary relative cursor-pointer"
                      style={{ height: `${heightPercent}%` }}
                    >
                      {/* Tooltip on hover */}
                      <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs py-1.5 px-2.5 rounded-md pointer-events-none transition-all duration-200 whitespace-nowrap shadow-lg scale-95 group-hover:scale-100 font-semibold z-50">
                        {item.clicks.toLocaleString()}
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

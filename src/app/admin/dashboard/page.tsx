"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import MetricCard from "@/src/components/dashboard/metric-card";
import { sampleMetrics } from "@/src/data/SampleData";

export default function DashboardPage() {

  const recentUsers = [
    { name: "John Doe", email: "john@example.com", role: "Administrator", status: "Active", time: "2 mins ago" },
    { name: "Jane Smith", email: "jane@example.com", role: "Editor", status: "Active", time: "1 hour ago" },
    { name: "Robert Johnson", email: "robert@example.com", role: "Subscriber", status: "Suspended", time: "3 hours ago" },
    { name: "Emily Davis", email: "emily@example.com", role: "Contributor", status: "Active", time: "1 day ago" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-r from-primary to-primary-hover text-white shadow-lg relative overflow-hidden flex flex-col justify-center min-h-[140px]">
        {/* Decorative circle overlays */}
        <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full translate-x-12 -translate-y-12 pointer-events-none animate-pulse" />
        <div className="absolute right-12 bottom-0 w-32 h-32 bg-white/5 rounded-full translate-x-6 translate-y-12 pointer-events-none" />
        
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Selamat Datang Kembali, Andreas!</h1>
        <p className="text-sm md:text-base text-white/80 mt-2 max-w-xl">
          Here is what's happening with your system today. All micro-services are operating normally and performing smoothly.
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {sampleMetrics.map((stat, i) => (
          <MetricCard
            key={i}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            isPositive={stat.isPositive}
          />
        ))}
      </div>

      {/* Grid: Main Table & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Table */}
        <Card className="lg:col-span-2 shadow-xs">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-lg font-bold">Recent System Access</CardTitle>
            <CardDescription>A live feed of users currently accessing the management panel.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/30 text-muted-foreground font-semibold">
                    <th className="p-4">User</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Activity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentUsers.map((user, i) => (
                    <tr key={i} className="hover:bg-secondary/20 transition-colors">
                      <td className="p-4 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                          {user.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-foreground">{user.name}</span>
                          <span className="text-xs text-muted-foreground">{user.email}</span>
                        </div>
                      </td>
                      <td className="p-4 text-muted-foreground">{user.role}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                          user.status === "Active"
                            ? "bg-success/10 text-success"
                            : "bg-destructive/10 text-destructive"
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="p-4 text-right text-xs text-muted-foreground">{user.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar Info/Card */}
        <Card className="shadow-xs flex flex-col justify-between">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-lg font-bold">System Integrity Status</CardTitle>
            <CardDescription>Real-time analytics monitor.</CardDescription>
          </CardHeader>
          <CardContent className="p-5 flex-grow space-y-4">
            {/* Status Item 1 */}
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-success animate-ping absolute" />
                <span className="w-2.5 h-2.5 rounded-full bg-success relative" />
                <span className="text-sm font-medium">Database Node</span>
              </div>
              <span className="text-xs text-muted-foreground font-mono">12ms latency</span>
            </div>

            {/* Status Item 2 */}
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-success" />
                <span className="text-sm font-medium">Auth Microservice</span>
              </div>
              <span className="text-xs text-muted-foreground font-mono">Active</span>
            </div>

            {/* Status Item 3 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-warning animate-pulse" />
                <span className="text-sm font-medium">CDN Node Cache</span>
              </div>
              <span className="text-xs text-muted-foreground font-mono">Syncing (88%)</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

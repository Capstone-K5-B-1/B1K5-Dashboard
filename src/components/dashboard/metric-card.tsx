import React from "react";
import { Card, CardContent } from "@/src/components/ui/Card";
import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export default function MetricCard({ title, value, change, isPositive }: MetricCardProps) {
  return (
    <Card className="shadow-sm border-none">
      <CardContent className="p-4 flex flex-col items-start gap-2">
        <span className="text-xs font-medium text-muted-foreground tracking-wider">
          {title}
        </span>
        <span className="text-3xl font-bold tracking-tight text-foreground">
          {value}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-primary/10 text-primary rounded-full px-2.5 py-0.5 select-none">
          {isPositive ? (
            <TrendingUp className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={3} />
          ) : (
            <TrendingDown className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={3} />
          )}
          {change}
        </span>
      </CardContent>
    </Card>
  );
}

export interface MetricData {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export const sampleMetrics: MetricData[] = [
  {
    title: "CTR",
    value: "2.45%",
    change: "+0.8% dari minggu lalu",
    isPositive: true,
  },
  {
    title: "Conversion Rate",
    value: "3.20%",
    change: "+1.5% dari minggu lalu",
    isPositive: true,
  },
  {
    title: "Total Clicks",
    value: "14,820",
    change: "-2.4% dari minggu lalu",
    isPositive: false,
  },
];

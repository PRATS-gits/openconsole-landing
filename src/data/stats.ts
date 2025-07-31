// Statistics and metrics data extracted from index.astro
import type { Stat, PerformanceMetric } from '../types/data';

export const performanceMetrics: PerformanceMetric[] = [
  {
    value: "99.9%",
    label: "Uptime",
    color: "text-green-400"
  },
  {
    value: "<100ms", 
    label: "Response",
    color: "text-blue-400"
  },
  {
    value: "24/7",
    label: "Monitoring", 
    color: "text-purple-400"
  }
];

export const integrationStats: Stat[] = [
  {
    value: "100+",
    label: "Integrations",
    color: "text-blue-400",
    description: "Available platform integrations"
  },
  {
    value: "99.9%", 
    label: "API Uptime",
    color: "text-green-400",
    description: "Guaranteed API availability"
  },
  {
    value: "<50ms",
    label: "Sync Speed", 
    color: "text-purple-400",
    description: "Data synchronization latency"
  },
  {
    value: "24/7",
    label: "Support",
    color: "text-yellow-400", 
    description: "Round-the-clock assistance"
  }
];

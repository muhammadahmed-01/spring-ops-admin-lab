import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { BenchmarkSnapshot, QueryStats } from "../types";

interface QueryChartProps {
  buggyStats: QueryStats | null;
  fixedStats: QueryStats | null;
  benchmark: BenchmarkSnapshot | null;
}

export default function QueryChart({ buggyStats, fixedStats, benchmark }: QueryChartProps) {
  const data = [
    {
      name: "Buggy",
      liveQueries: buggyStats?.queryCount ?? 0,
      k6P95: benchmark?.buggy.p95_ms ?? 0,
    },
    {
      name: "Fixed",
      liveQueries: fixedStats?.queryCount ?? 0,
      k6P95: benchmark?.fixed.p95_ms ?? 0,
    },
  ];

  return (
    <section className="panel">
      <h2>Query count vs k6 p95</h2>
      <p className="hint">
        Live query counts from `/api/orders/stats/*`. k6 p95 from P1 benchmark snapshot.
      </p>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis yAxisId="queries" label={{ value: "SQL / req", angle: -90, position: "insideLeft" }} />
            <YAxis
              yAxisId="latency"
              orientation="right"
              label={{ value: "k6 p95 (ms)", angle: 90, position: "insideRight" }}
            />
            <Tooltip />
            <Legend />
            <Bar yAxisId="queries" dataKey="liveQueries" name="Live query count" fill="#c0392b" />
            <Bar yAxisId="latency" dataKey="k6P95" name="k6 p95 (ms)" fill="#2980b9" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

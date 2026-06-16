import { useCallback, useEffect, useState } from "react";
import {
  fetchBenchmarkSnapshot,
  fetchHealthStatus,
  fetchOrders,
  fetchQueryStats,
} from "./api";
import FilterForm from "./components/FilterForm";
import OrdersTable from "./components/OrdersTable";
import QueryChart from "./components/QueryChart";
import type { BenchmarkSnapshot, OrderFilters, OrderSummary, QueryStats } from "./types";

const defaultFilters: OrderFilters = {
  mode: "fixed",
  customer: "",
  status: "",
  fromDate: "",
  toDate: "",
};

export default function App() {
  const [filters, setFilters] = useState<OrderFilters>(defaultFilters);
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [buggyStats, setBuggyStats] = useState<QueryStats | null>(null);
  const [fixedStats, setFixedStats] = useState<QueryStats | null>(null);
  const [benchmark, setBenchmark] = useState<BenchmarkSnapshot | null>(null);
  const [health, setHealth] = useState("CHECKING");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async (nextFilters: OrderFilters) => {
    setLoading(true);
    setError(null);
    try {
      const [orderRows, buggy, fixed, bench, healthStatus] = await Promise.all([
        fetchOrders(nextFilters),
        fetchQueryStats("buggy"),
        fetchQueryStats("fixed"),
        fetchBenchmarkSnapshot(),
        fetchHealthStatus(),
      ]);
      setOrders(orderRows);
      setBuggyStats(buggy);
      setFixedStats(fixed);
      setBenchmark(bench);
      setHealth(healthStatus);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard(defaultFilters);
  }, [loadDashboard]);

  return (
    <main className="layout">
      <header>
        <div>
          <p className="eyebrow">Project 4 · Spring API + thin React admin</p>
          <h1>Ops visibility for the P1 orders API</h1>
          <p className="lede">
            Backend owns 90% of the behavior. This UI is operational visibility only: one filter
            form, one table, one chart.
          </p>
        </div>
        <div className={`health health-${health.toLowerCase()}`}>API health: {health}</div>
      </header>

      {error && <p className="error">{error}</p>}

      <FilterForm
        filters={filters}
        loading={loading}
        onApply={(nextFilters) => {
          setFilters(nextFilters);
          void loadDashboard(nextFilters);
        }}
      />

      <QueryChart buggyStats={buggyStats} fixedStats={fixedStats} benchmark={benchmark} />

      <OrdersTable orders={orders} mode={filters.mode} />
    </main>
  );
}

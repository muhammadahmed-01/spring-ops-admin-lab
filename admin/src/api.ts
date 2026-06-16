import type { BenchmarkSnapshot, OrderFilters, OrderSummary, QueryStats } from "./types";

function buildSearchParams(filters: OrderFilters): string {
  const params = new URLSearchParams({ mode: filters.mode });
  if (filters.customer.trim()) {
    params.set("customer", filters.customer.trim());
  }
  if (filters.status) {
    params.set("status", filters.status);
  }
  if (filters.fromDate) {
    params.set("fromDate", filters.fromDate);
  }
  if (filters.toDate) {
    params.set("toDate", filters.toDate);
  }
  return params.toString();
}

export async function fetchOrders(filters: OrderFilters): Promise<OrderSummary[]> {
  const response = await fetch(`/api/orders/search?${buildSearchParams(filters)}`);
  if (!response.ok) {
    throw new Error(`Orders request failed (${response.status})`);
  }
  return response.json();
}

export async function fetchQueryStats(mode: "buggy" | "fixed"): Promise<QueryStats> {
  const response = await fetch(`/api/orders/stats/${mode}`);
  if (!response.ok) {
    throw new Error(`Stats request failed (${response.status})`);
  }
  return response.json();
}

export async function fetchHealthStatus(): Promise<string> {
  const response = await fetch("/actuator/health");
  if (!response.ok) {
    throw new Error(`Health check failed (${response.status})`);
  }
  const body = (await response.json()) as { status?: string };
  return body.status ?? "UNKNOWN";
}

export async function fetchBenchmarkSnapshot(): Promise<BenchmarkSnapshot> {
  const response = await fetch("/benchmark.json");
  if (!response.ok) {
    throw new Error("Benchmark snapshot missing");
  }
  return response.json();
}

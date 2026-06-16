export type PerfMode = "buggy" | "fixed";

export interface OrderItem {
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderSummary {
  orderId: number;
  customerName: string;
  status: string;
  createdAt: string;
  itemCount: number;
  totalAmount: number;
  items: OrderItem[];
}

export interface QueryStats {
  queryCount: number;
  orderCount: number;
  mode: string;
}

export interface BenchmarkSnapshot {
  source: string;
  buggy: { p95_ms: number; query_count: number };
  fixed: { p95_ms: number; query_count: number };
}

export interface OrderFilters {
  mode: PerfMode;
  customer: string;
  status: string;
  fromDate: string;
  toDate: string;
}

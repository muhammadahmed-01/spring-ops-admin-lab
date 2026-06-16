import type { OrderSummary } from "../types";

interface OrdersTableProps {
  orders: OrderSummary[];
  mode: string;
}

export default function OrdersTable({ orders, mode }: OrdersTableProps) {
  return (
    <section className="panel">
      <h2>Orders ({mode} path)</h2>
      <p className="hint">{orders.length} rows after filters</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Items</th>
              <th>Total</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.orderId}>
                <td>{order.orderId}</td>
                <td>{order.customerName}</td>
                <td>{order.status}</td>
                <td>{order.itemCount}</td>
                <td>{order.totalAmount.toFixed(2)}</td>
                <td>{new Date(order.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

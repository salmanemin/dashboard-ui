import { useNavigate } from "react-router-dom";
import { MoreHorizontal } from "lucide-react";
import type { OrderRecord } from "@/data/mockData";
import { Avatar, money, Status } from "@/components/common/DashboardPrimitives";

export function OrdersTable({ items, compact = false }: { items: OrderRecord[]; compact?: boolean }) {
  const navigate = useNavigate();
  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr><th>Order</th><th>Customer</th><th>Product</th><th>Date</th><th>Amount</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr>
        </thead>
        <tbody>
          {items.slice(0, compact ? 5 : items.length).map((order) => (
            <tr key={order.id}>
              <td><button className="btn btn-ghost" style={{ height: 25, padding: "0 5px", fontFamily: "var(--app-font-mono)", fontSize: 10 }} onClick={() => navigate(`/orders/${order.id}`)}>{order.id}</button></td>
              <td><div className="person"><Avatar initials={order.initials} /><span>{order.customer}</span></div></td>
              <td>{order.product}</td>
              <td className="muted">{order.date}</td>
              <td style={{ fontWeight: 600 }}>{money(order.amount)}</td>
              <td><Status>{order.status}</Status></td>
              <td><button className="icon-btn" aria-label={`View order ${order.id}`} onClick={() => navigate(`/orders/${order.id}`)}><MoreHorizontal size={16} /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

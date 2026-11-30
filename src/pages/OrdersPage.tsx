import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ChevronLeft, Download, Search } from "lucide-react";
import { CardHeading, PageHeading, Status, money } from "@/components/common/DashboardPrimitives";
import { OrdersTable } from "@/components/tables/OrdersTable";
import { mockDashboardService } from "@/services/mockDashboardService";
import { useToast } from "@/components/layout/ToastContext";

const sampleOrders = mockDashboardService.listOrders();

export function OrdersPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All status");
  const [date, setDate] = useState("");
  const filtered = useMemo(
    () => sampleOrders
      .filter((order) => `${order.id} ${order.customer} ${order.product}`.toLowerCase().includes(query.toLowerCase()))
      .filter((order) => status === "All status" || order.status === status)
      .filter((order) => !date || order.date.toLowerCase().includes(date.toLowerCase())),
    [query, status, date],
  );
  const notify = useToast();

  return (
    <>
      <PageHeading
        eyebrow="FULFILLMENT"
        title="Orders"
        description="Track payments, fulfillment and customer purchases."
        action={<button className="btn" onClick={() => notify("Orders in this template are sample data. Connect your own service to import orders.")}><Download size={14} />Export</button>}
      />
      <div className="toolbar">
        <div className="search-wrap"><Search size={15} /><input className="input-control" aria-label="Search orders" placeholder="Search order or customer..." value={query} onChange={(event) => setQuery(event.target.value)} /></div>
        <select className="select-control" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter order status">
          <option>All status</option>{["Paid", "Pending", "Processing", "Delivered", "Cancelled"].map((item) => <option key={item}>{item}</option>)}
        </select>
        <input className="input-control" aria-label="Filter by month" placeholder="Date contains (e.g. Aug)" value={date} onChange={(event) => setDate(event.target.value)} style={{ width: 145 }} />
        <span className="muted" style={{ fontSize: 11, marginLeft: "auto" }}>{filtered.length} orders</span>
      </div>
      <section className="card">
        <OrdersTable items={filtered} />
        {filtered.length === 0 && <div style={{ padding: 36, textAlign: "center" }} className="muted">No orders match your filters.</div>}
        <div className="table-footer">
          <span>Showing {filtered.length} sample orders</span>
          <button className="btn btn-ghost" onClick={() => { setQuery(""); setStatus("All status"); setDate(""); }}>Clear filters</button>
        </div>
      </section>
    </>
  );
}

export function OrderDetailPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const order = orderId ? mockDashboardService.getOrder(orderId) : undefined;
  if (!order) return <div role="status" className="card" style={{ padding: 24 }}>That order could not be found in the sample dataset.</div>;

  return (
    <>
      <button className="btn btn-ghost" style={{ marginBottom: 20 }} onClick={() => navigate("/orders")}><ChevronLeft size={14} />Back to orders</button>
      <PageHeading eyebrow={order.id} title="Order details" description={`Placed by ${order.customer} on ${order.date}.`} action={<Status>{order.status}</Status>} />
      <div className="detail-grid">
        <section className="card">
          <CardHeading title="Order summary" subtitle="Sample order information" />
          <div className="detail-list">
            {[
              ["Order ID", order.id], ["Product", order.product], ["Customer", order.customer],
              ["Email", order.email], ["Order date", order.date], ["Payment status", order.status], ["Total", money(order.amount)],
            ].map(([label, value]) => <div className="detail-row" key={label}><span className="muted">{label}</span><strong>{value}</strong></div>)}
          </div>
        </section>
        <section className="card">
          <CardHeading title="Fulfillment" subtitle="Order status timeline" />
          <div className="activity-list">
            {["Order placed", "Payment confirmed", "Preparing shipment", "Delivered"].map((step, index) => (
              <div className="activity-item" key={step}>
                <span className="activity-dot" style={{ background: index < 2 ? "hsl(var(--chart-2))" : "hsl(var(--muted-foreground))" }} />
                <div><p><strong>{step}</strong></p><time>{index === 0 ? order.date : index === 1 ? "Payment received" : "Awaiting update"}</time></div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

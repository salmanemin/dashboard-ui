import { useState } from "react";
import { Activity, CreditCard, ShoppingBag, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CardHeading, MetricCard, PageHeading } from "@/components/common/DashboardPrimitives";
import { ChartTooltip } from "@/components/charts/ChartTooltip";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { TrafficChart } from "@/components/charts/TrafficChart";
import { mockDashboardService } from "@/services/mockDashboardService";

export function AnalyticsPage() {
  const [view, setView] = useState("Overview");
  const salesData = mockDashboardService.getSalesSeries();
  const funnel = [
    { label: "Store visits", count: "78,492", width: "100%" },
    { label: "Product views", count: "46,702", width: "72%" },
    { label: "Added to cart", count: "12,818", width: "45%" },
    { label: "Completed checkout", count: "2,856", width: "29%" },
  ];

  return (
    <>
      <PageHeading
        eyebrow="PERFORMANCE"
        title="Analytics"
        description="Understand the signals behind your store’s growth."
        action={<select className="select-control" aria-label="Analytics range"><option>Last 30 days</option><option>Last 7 days</option><option>Last 90 days</option></select>}
      />
      <div className="metric-grid">
        <MetricCard label="Gross sales" value="$48,294.80" change="12.8%" note="over prior period" icon={CreditCard} />
        <MetricCard label="Sessions" value="78,492" change="6.4%" note="over prior period" icon={Activity} />
        <MetricCard label="Avg. order value" value="$83.41" change="2.1%" note="over prior period" icon={ShoppingBag} />
        <MetricCard label="Returning customers" value="38.6%" change="3.2%" note="over prior period" icon={Users} />
      </div>
      <div className="toolbar" role="tablist" aria-label="Analytics views">
        {["Overview", "Acquisition", "Sales"].map((tab) => (
          <button key={tab} role="tab" aria-selected={view === tab} className={`btn ${view === tab ? "btn-primary" : ""}`} onClick={() => setView(tab)}>{tab}</button>
        ))}
      </div>
      <div className="chart-grid">
        <RevenueChart full />
        <section className="card">
          <CardHeading title={view === "Acquisition" ? "Sessions by channel" : "Sales performance"} subtitle={view === "Sales" ? "Order volume over the week" : "Orders by day of week"} />
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} margin={{ top: 15, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="sales" name="Orders" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
      <div className="chart-grid equal">
        <TrafficChart />
        <section className="card">
          <CardHeading title="Conversion funnel" subtitle="Visits through completed purchase" />
          <div className="detail-list">
            {funnel.map((step, index) => (
              <div key={step.label} style={{ margin: "14px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 7 }}>
                  <span>{step.label}</span><strong>{step.count}</strong>
                </div>
                <div style={{ height: 6, background: "hsl(var(--muted))", borderRadius: 5 }}>
                  <div style={{ height: 6, width: step.width, background: `hsl(var(--chart-${index + 1}))`, borderRadius: 5 }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

import { useState } from "react";
import { ArrowDownRight, Box, CreditCard, Download, ShoppingBag, TrendingUp, Users } from "lucide-react";
import { CardHeading, MetricCard, money, PageHeading } from "@/components/common/DashboardPrimitives";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { SalesChart } from "@/components/charts/SalesChart";
import { TrafficChart } from "@/components/charts/TrafficChart";
import { mockDashboardService } from "@/services/mockDashboardService";
import { useToast } from "@/components/layout/ToastContext";

export function ReportsPage() {
  const [range, setRange] = useState("Last 30 days");
  const notify = useToast();
  const products = mockDashboardService.listProducts();
  const productRevenue = [12624, 9180, 6320, 4875];

  const downloadReport = () => {
    const data = mockDashboardService.getRevenueSeries();
    const rows = ["Date,Revenue,Previous period", ...data.map((point) => `${point.label},${point.revenue},${point.previous}`)];
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "dashboard-revenue-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
    notify("Revenue report exported as CSV");
  };

  return (
    <>
      <PageHeading
        eyebrow="INSIGHTS"
        title="Reports"
        description="A clear snapshot of the numbers that matter."
        action={
          <div style={{ display: "flex", gap: 8 }}>
            <select className="select-control" value={range} onChange={(event) => setRange(event.target.value)} aria-label="Report date range">
              <option>Last 7 days</option><option>Last 30 days</option><option>Last 90 days</option>
            </select>
            <button className="btn btn-primary" onClick={downloadReport}><Download size={14} />Export CSV</button>
          </div>
        }
      />
      <div className="report-hero">
        <div>
          <div className="eyebrow" style={{ color: "hsl(var(--chart-3))" }}>PERIOD SUMMARY · {range.toUpperCase()}</div>
          <h2>Steady growth, stronger returning customers.</h2>
          <p>Compared to the previous equivalent period. Sample data for interface preview.</p>
        </div>
        <TrendingUp size={36} style={{ color: "hsl(var(--chart-3))" }} />
      </div>
      <div className="metric-grid">
        <MetricCard label="Net sales" value="$48,294.80" change="12.8%" note="period over period" icon={CreditCard} />
        <MetricCard label="Orders fulfilled" value="1,429" change="4.6%" note="period over period" icon={ShoppingBag} />
        <MetricCard label="New customers" value="384" change="8.2%" note="period over period" icon={Users} />
        <MetricCard label="Refund rate" value="1.24%" change="0.3%" note="improvement" icon={ArrowDownRight} />
      </div>
      <div className="chart-grid"><RevenueChart full /><SalesChart /></div>
      <div className="chart-grid equal">
        <section className="card">
          <CardHeading title="Top products" subtitle="Revenue by catalog item" />
          <div className="detail-list">
            {products.slice(0, 4).map((product, index) => (
              <div className="detail-row" key={product.id}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span className="product-swatch"><Box size={15} /></span><span>{product.name}</span>
                </div>
                <strong>{money(productRevenue[index])}</strong>
              </div>
            ))}
          </div>
        </section>
        <TrafficChart />
      </div>
    </>
  );
}

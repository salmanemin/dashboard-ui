import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CalendarDays, ChevronDown, CreditCard, ShoppingBag, TrendingUp, Users } from "lucide-react";
import { MetricCard, CardHeading, PageHeading } from "@/components/common/DashboardPrimitives";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { SalesChart } from "@/components/charts/SalesChart";
import { TrafficChart } from "@/components/charts/TrafficChart";
import { OrdersTable } from "@/components/tables/OrdersTable";
import { mockDashboardService } from "@/services/mockDashboardService";

export function OverviewPage() {
  const navigate = useNavigate();
  const overview = mockDashboardService.getOverview();

  return (
    <>
      <PageHeading
        eyebrow="MONDAY, AUGUST 19, 2024"
        title="Good morning, Alex"
        description="Here’s what’s happening across your store today."
        action={<button className="btn" onClick={() => navigate("/reports")}><CalendarDays size={15} />Aug 1 — Aug 19, 2024<ChevronDown size={13} /></button>}
      />
      <div className="metric-grid">
        <MetricCard label="Total revenue" value="$48,294.80" change="12.8%" note="vs. last month" icon={CreditCard} />
        <MetricCard label="Total users" value="2,840" change="8.2%" note="vs. last month" icon={Users} />
        <MetricCard label="Total orders" value="1,429" change="4.6%" note="vs. last month" icon={ShoppingBag} />
        <MetricCard label="Conversion rate" value="3.64%" change="0.8%" note="vs. last month" icon={TrendingUp} />
      </div>
      <div className="chart-grid"><RevenueChart /><SalesChart /></div>
      <div className="lower-grid">
        <section className="card">
          <CardHeading
            title="Recent orders"
            subtitle="Your latest customer activity"
            action={<Link to="/orders" className="btn btn-ghost" style={{ fontSize: 11 }}>All orders <ArrowRight size={14} /></Link>}
          />
          <OrdersTable items={overview.orders} compact />
        </section>
        <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
          <TrafficChart />
          <section className="card">
            <CardHeading title="Recent activity" subtitle="Latest updates in your workspace" />
            <div className="activity-list">
              {overview.activities.map((activity, index) => (
                <div className="activity-item" key={activity.name}>
                  <span className="activity-dot" style={{ opacity: 1 - index * 0.16 }} />
                  <div style={{ flex: 1 }}>
                    <p><strong>{activity.name}</strong> {activity.action}</p>
                    <time>{activity.time}</time>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

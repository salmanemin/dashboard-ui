import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { CardHeading } from "@/components/common/DashboardPrimitives";
import { mockDashboardService } from "@/services/mockDashboardService";

export function TrafficChart() {
  const data = mockDashboardService.getTrafficSources();
  return (
    <section className="card">
      <CardHeading title="Traffic sources" subtitle="Sessions by acquisition channel" />
      <div style={{ display: "flex", alignItems: "center", gap: 15, padding: "8px 18px 18px" }}>
        <div style={{ width: "54%", height: 190 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={53} outerRadius={78} paddingAngle={3} stroke="none">
                {data.map((item) => <Cell key={item.name} fill={item.color} />)}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{ flex: 1 }}>
          {data.map((source) => (
            <div key={source.name} style={{ display: "flex", alignItems: "center", gap: 8, margin: "11px 0", fontSize: 10 }}>
              <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: 8, background: source.color }} />
              <span style={{ flex: 1 }}>{source.name}</span>
              <strong>{source.value}%</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

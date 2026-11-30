import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CardHeading } from "@/components/common/DashboardPrimitives";
import { ChartTooltip } from "@/components/charts/ChartTooltip";
import { mockDashboardService } from "@/services/mockDashboardService";

export function SalesChart() {
  const data = mockDashboardService.getSalesSeries();
  return (
    <section className="card">
      <CardHeading title="Sales performance" subtitle="Orders by day of week" />
      <div className="chart-wrap compact">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 12, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="sales" name="Orders" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

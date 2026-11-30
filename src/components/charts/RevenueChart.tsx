import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CardHeading, compactMoney } from "@/components/common/DashboardPrimitives";
import { ChartTooltip } from "@/components/charts/ChartTooltip";
import { mockDashboardService } from "@/services/mockDashboardService";

export function RevenueChart({ full = false }: { full?: boolean }) {
  const [period, setPeriod] = useState("Last 30 days");
  const series = mockDashboardService.getRevenueSeries();
  const data =
    period === "Last 7 days"
      ? series.slice(-5)
      : period === "Last 90 days"
        ? [...series, ...series.slice(0, 4)]
        : series;

  return (
    <section className="card">
      <CardHeading
        title="Revenue over time"
        subtitle="Daily revenue compared with previous period"
        action={
          <select
            className="select-control"
            aria-label="Revenue chart period"
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
          >
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
        }
      />
      <div className={`chart-wrap ${full ? "" : "compact"}`}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--chart-1))" stopOpacity={0.18} />
                <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} interval="preserveStartEnd" />
            <YAxis tickFormatter={compactMoney} tickLine={false} axisLine={false} width={45} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
            <Tooltip content={<ChartTooltip />} />
            <Area type="monotone" dataKey="revenue" name="Revenue" stroke="hsl(var(--chart-1))" strokeWidth={2.2} fill="url(#revFill)" activeDot={{ r: 4, strokeWidth: 0 }} />
            <Line type="monotone" dataKey="previous" name="Previous period" stroke="hsl(var(--chart-4))" strokeWidth={1.6} strokeDasharray="4 4" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

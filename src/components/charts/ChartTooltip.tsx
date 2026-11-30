import type { TooltipProps } from "recharts";
import { money } from "@/components/common/DashboardPrimitives";

interface ChartPoint {
  dataKey: string;
  name: string;
  value: number;
  color: string;
}

export function ChartTooltip({
  active,
  payload,
  label,
}: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;

  return (
    <div className="chart-tooltip">
      <strong>{String(label)}</strong>
      {(payload as ChartPoint[]).map((item) => (
        <div key={item.dataKey} style={{ color: item.color }}>
          {item.name}: {item.dataKey === "revenue" || item.dataKey === "previous" ? money(item.value) : item.value}
        </div>
      ))}
    </div>
  );
}

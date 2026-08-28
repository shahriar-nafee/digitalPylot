import { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Calendar } from "lucide-react";
import { Panel, PanelHeader } from "@/components/ui/panel";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border-subtle bg-surface px-3 py-2 shadow-md">
      <p className="text-xs font-medium text-text-muted">{label}</p>
      <p className="text-sm font-semibold text-brand-orange">
        {payload[0].value.toLocaleString()}
      </p>
    </div>
  );
}

export default function SalesAnalyticsCard({ data = [], year }) {
  const maxValue = useMemo(
    () => Math.max(0, ...data.map((d) => d.value)),
    [data],
  );

  return (
    <Panel className="flex flex-col pb-4 pr-4 divide-y-0">
      <PanelHeader
        title="Sales Analytics"
        action={
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-border-subtle px-3 py-1.5 text-sm font-medium text-text-secondary hover:bg-app-bg"
          >
            <Calendar className="h-4 w-4 text-text-muted" />
            {year}
          </button>
        }
      />

      {data.length === 0 ? (
        <p className="py-8 text-center text-sm text-text-muted">
          No sales data to show yet.
        </p>
      ) : (
        <div className="h-64 w-full sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
            >
              <defs>
                <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F4801E" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#F4801E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                vertical={false}
                stroke="#ececef"
                strokeDasharray="0"
              />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9aa1ac", fontSize: 12 }}
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9aa1ac", fontSize: 12 }}
                tickFormatter={(v) => `${v / 1000}k`}
                domain={[10000, 60000]}
                ticks={[10000, 20000, 30000, 40000, 50000, 60000]}
              />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ stroke: "#ececef" }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#F4801E"
                strokeWidth={2.5}
                fill="url(#salesFill)"
                dot={{ r: 4, fill: "#F4801E", strokeWidth: 0 }}
                activeDot={{ r: 6 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  );
}

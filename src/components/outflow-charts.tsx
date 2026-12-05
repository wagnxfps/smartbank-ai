import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  TOTAL_OUTFLOW_CENTS,
  formatShare,
  formatUSD,
  monthlyTotals,
  outflowKindLabel,
  outflows,
} from "@/lib/finance-data";
import { cn } from "@/lib/utils";

type TipProps = {
  active?: boolean;
  payload?: Array<{ payload?: { label: string; cents: number } }>;
};

function ChartTip({ active, payload }: TipProps) {
  const item = payload?.[0]?.payload;
  if (!active || !item) return null;
  return (
    <div className="rounded-xl border border-border bg-popover px-3 py-2 text-xs shadow-lg">
      <p className="font-semibold text-popover-foreground">{item.label}</p>
      <p className="money mt-0.5 text-muted-foreground">
        {formatUSD(item.cents)} · {formatShare(item.cents)}
      </p>
    </div>
  );
}

/** Donut of outflow categories; hovering or tapping a slice or a legend row shows it in the centre. */
export function OutflowDonut() {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? undefined : outflows[active];

  return (
    <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)]">
      <div className="relative mx-auto h-56 w-full max-w-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={outflows}
              dataKey="cents"
              nameKey="label"
              innerRadius="68%"
              outerRadius="100%"
              paddingAngle={3}
              cornerRadius={6}
              stroke="none"
              startAngle={90}
              endAngle={-270}
              isAnimationActive={false}
              onMouseEnter={(_, index) => setActive(index)}
              onMouseLeave={() => setActive(null)}
              onClick={(_, index) => setActive(index)}
            >
              {outflows.map((category, index) => (
                <Cell
                  key={category.id}
                  fill={category.color}
                  opacity={active === null || active === index ? 1 : 0.3}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-10 text-center">
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            {current ? current.label : "Saídas totais"}
          </p>
          <p className="money mt-1 text-lg font-semibold">
            {formatUSD(current ? current.cents : TOTAL_OUTFLOW_CENTS)}
          </p>
          <p className="mt-0.5 text-xs text-primary">
            {current ? formatShare(current.cents) : "100%"}
          </p>
        </div>
      </div>

      <ul className="space-y-1.5">
        {outflows.map((category, index) => (
          <li key={category.id}>
            <button
              type="button"
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(index)}
              className={cn(
                "grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                active === index ? "bg-accent" : "hover:bg-accent/60",
              )}
            >
              <span className="size-2.5 rounded-full" style={{ backgroundColor: category.color }} />
              <span className="min-w-0">
                <span className="block text-sm font-medium">{category.label}</span>
                <span className="block text-xs text-muted-foreground">
                  {outflowKindLabel[category.kind]}
                </span>
              </span>
              <span className="text-right">
                <span className="money block text-sm font-semibold">
                  {formatUSD(category.cents)}
                </span>
                <span className="block text-xs text-muted-foreground">
                  {formatShare(category.cents)}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OutflowBars() {
  const data = outflows.map((category) => ({ ...category, value: category.cents / 100 }));
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, bottom: 4, left: 0 }}>
          <CartesianGrid horizontal={false} stroke="var(--border)" />
          <XAxis
            type="number"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            tickFormatter={(value: number) => `${Math.round(value / 1000)} mil`}
          />
          <YAxis
            type="category"
            dataKey="label"
            width={120}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
          />
          <Tooltip cursor={{ fill: "var(--accent)", opacity: 0.4 }} content={<ChartTip />} />
          <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={22}>
            {data.map((category) => (
              <Cell key={category.id} fill={category.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

type MonthTipProps = {
  active?: boolean;
  payload?: Array<{ payload?: { label: string; outCents: number; inCents: number } }>;
};

function MonthTip({ active, payload }: MonthTipProps) {
  const item = payload?.[0]?.payload;
  if (!active || !item) return null;
  return (
    <div className="rounded-xl border border-border bg-popover px-3 py-2 text-xs shadow-lg">
      <p className="font-semibold text-popover-foreground">{item.label}</p>
      <p className="money mt-0.5 text-muted-foreground">Saídas: {formatUSD(item.outCents)}</p>
      <p className="money text-muted-foreground">Entradas: {formatUSD(item.inCents)}</p>
    </div>
  );
}

export function MonthlyBars() {
  const data = monthlyTotals.map((month) => ({
    ...month,
    saidas: month.outCents / 100,
    entradas: month.inCents / 100,
  }));
  return (
    <div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: 0 }} barGap={6}>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            />
            <YAxis
              width={44}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
              tickFormatter={(value: number) => `${Math.round(value / 1000)} mil`}
            />
            <Tooltip cursor={{ fill: "var(--accent)", opacity: 0.4 }} content={<MonthTip />} />
            <Bar dataKey="saidas" fill="var(--chart-2)" radius={[6, 6, 0, 0]} maxBarSize={36} />
            <Bar dataKey="entradas" fill="var(--chart-1)" radius={[6, 6, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex gap-5 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-chart-2" /> Saídas
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-chart-1" /> Entradas
        </span>
      </div>
    </div>
  );
}

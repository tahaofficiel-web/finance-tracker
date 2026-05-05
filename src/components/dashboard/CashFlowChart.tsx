import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useFinance, inRange } from "@/store/finance-store";
import { useMemo } from "react";
import { format, parseISO, eachDayOfInterval, startOfDay } from "date-fns";

const ChartCardHeader = () => (
  <div className="flex items-center justify-between">
    <div>
      <h3 className="text-base font-semibold text-foreground">Cash Flow</h3>
      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-chart-income" />Income</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-chart-expense" />Expenses</span>
      </div>
    </div>
  </div>
);

export const CashFlowChart = () => {
  const { transactions, range } = useFinance();

  const data = useMemo(() => {
    const from = parseISO(range.from);
    const to = parseISO(range.to);
    const days = eachDayOfInterval({ start: from, end: to });
    // Bucket by ~7 buckets
    const bucketCount = Math.min(7, days.length);
    const step = Math.max(1, Math.ceil(days.length / bucketCount));
    const buckets: { day: string; income: number; expenses: number }[] = [];
    for (let i = 0; i < days.length; i += step) {
      const slice = days.slice(i, i + step);
      const start = slice[0];
      const end = slice[slice.length - 1];
      const startISO = startOfDay(start).toISOString().slice(0, 10);
      const endISO = startOfDay(end).toISOString().slice(0, 10);
      let income = 0, expenses = 0;
      for (const t of transactions) {
        if (t.date >= startISO && t.date <= endISO) {
          if (t.type === "income") income += t.amount;
          else expenses += t.amount;
        }
      }
      buckets.push({ day: format(start, "MMM d"), income, expenses });
    }
    return buckets;
  }, [transactions, range]);

  return (
  <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] border border-border/60">
    <ChartCardHeader />
    <div className="h-64 mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap="25%">
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            tickFormatter={(v) => v === 0 ? "$0" : v >= 1000 ? `$${v/1000}k` : `$${v}`} />
          <Tooltip cursor={{ fill: "hsl(var(--muted))" }} contentStyle={{ borderRadius: 12, border: "1px solid hsl(var(--border))", fontSize: 12 }} />
          <Bar dataKey="income" fill="hsl(var(--chart-income))" radius={[6,6,0,0]} maxBarSize={14} />
          <Bar dataKey="expenses" fill="hsl(var(--chart-expense))" radius={[6,6,0,0]} maxBarSize={14} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);
};

export default CashFlowChart;
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { useFinance, inRange, fmtMoney } from "@/store/finance-store";
import { useMemo } from "react";

const colorMap: Record<string, string> = {
  Housing: "hsl(var(--chart-housing))",
  "Food & Dining": "hsl(var(--chart-food))",
  Transport: "hsl(var(--chart-transport))",
  Shopping: "hsl(var(--chart-shopping))",
  Entertainment: "hsl(var(--chart-entertainment))",
  Others: "hsl(var(--chart-others))",
};

export const ExpenseBreakdown = () => {
  const { transactions, range } = useFinance();
  const { slices, total } = useMemo(() => {
    const map = new Map<string, number>();
    for (const t of transactions) {
      if (t.type !== "expense") continue;
      if (!inRange(t.date, range)) continue;
      map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
    }
    const total = Array.from(map.values()).reduce((a, b) => a + b, 0) || 1;
    const slices = Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name, amount]) => ({
        name,
        amount,
        value: Math.round((amount / total) * 100),
        color: colorMap[name] ?? "hsl(var(--chart-others))",
      }));
    return { slices, total };
  }, [transactions, range]);

  return (
  <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] border border-border/60">
    <div className="flex items-center justify-between">
      <h3 className="text-base font-semibold text-foreground">Expense Breakdown</h3>
    </div>

    <div className="grid grid-cols-2 gap-4 mt-4 items-center">
      <div className="relative h-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={slices} dataKey="value" innerRadius={60} outerRadius={88} paddingAngle={2} stroke="none">
              {slices.map((s) => <Cell key={s.name} fill={s.color} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-lg font-bold text-foreground">{fmtMoney(total === 1 && slices.length === 0 ? 0 : total)}</span>
          <span className="text-xs text-muted-foreground">Total</span>
        </div>
      </div>

      <div className="space-y-2.5">
        {slices.map((s) => (
          <div key={s.name} className="flex items-center text-sm gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
            <span className="text-foreground flex-1 truncate">{s.name}</span>
            <span className="text-muted-foreground tabular-nums w-8 text-right">{s.value}%</span>
            <span className="text-foreground font-medium tabular-nums w-20 text-right">{fmtMoney(s.amount)}</span>
          </div>
        ))}
        {slices.length === 0 && <p className="text-xs text-muted-foreground">No expenses in this period.</p>}
      </div>
    </div>
  </div>
);
};

export default ExpenseBreakdown;
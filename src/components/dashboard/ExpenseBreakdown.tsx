import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

const slices = [
  { name: "Housing", value: 35, amount: "$1,393.88", color: "hsl(var(--chart-housing))" },
  { name: "Food & Dining", value: 20, amount: "$796.50", color: "hsl(var(--chart-food))" },
  { name: "Transport", value: 15, amount: "$597.38", color: "hsl(var(--chart-transport))" },
  { name: "Shopping", value: 10, amount: "$398.25", color: "hsl(var(--chart-shopping))" },
  { name: "Entertainment", value: 8, amount: "$318.60", color: "hsl(var(--chart-entertainment))" },
  { name: "Others", value: 12, amount: "$478.89", color: "hsl(var(--chart-others))" },
];

export const ExpenseBreakdown = () => (
  <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] border border-border/60">
    <div className="flex items-center justify-between">
      <h3 className="text-base font-semibold text-foreground">Expense Breakdown</h3>
      <select className="text-xs bg-secondary text-foreground rounded-md px-3 py-1.5 border border-border outline-none">
        <option>This Month</option>
        <option>Last Month</option>
      </select>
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
          <span className="text-lg font-bold text-foreground">$3,982.50</span>
          <span className="text-xs text-muted-foreground">Total</span>
        </div>
      </div>

      <div className="space-y-2.5">
        {slices.map((s) => (
          <div key={s.name} className="flex items-center text-sm gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
            <span className="text-foreground flex-1 truncate">{s.name}</span>
            <span className="text-muted-foreground tabular-nums w-8 text-right">{s.value}%</span>
            <span className="text-foreground font-medium tabular-nums w-20 text-right">{s.amount}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ExpenseBreakdown;
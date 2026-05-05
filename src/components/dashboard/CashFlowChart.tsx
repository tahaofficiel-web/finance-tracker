import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { day: "May 1", income: 520, expenses: 220 },
  { day: "May 6", income: 980, expenses: 540 },
  { day: "May 11", income: 540, expenses: 590 },
  { day: "May 16", income: 880, expenses: 600 },
  { day: "May 21", income: 720, expenses: 470 },
  { day: "May 26", income: 1180, expenses: 480 },
  { day: "May 31", income: 600, expenses: 420 },
];

const ChartCardHeader = () => (
  <div className="flex items-center justify-between">
    <div>
      <h3 className="text-base font-semibold text-foreground">Cash Flow</h3>
      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-chart-income" />Income</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-chart-expense" />Expenses</span>
      </div>
    </div>
    <select className="text-xs bg-secondary text-foreground rounded-md px-3 py-1.5 border border-border outline-none">
      <option>Daily</option>
      <option>Weekly</option>
      <option>Monthly</option>
    </select>
  </div>
);

export const CashFlowChart = () => (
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

export default CashFlowChart;
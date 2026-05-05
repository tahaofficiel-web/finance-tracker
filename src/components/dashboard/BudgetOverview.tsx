import { Home, Utensils, Car, ShoppingBag, Gamepad2, LucideIcon } from "lucide-react";

interface Row { icon: LucideIcon; name: string; spent: string; total: string; pct: number; color: string; bg: string; }

const rows: Row[] = [
  { icon: Home, name: "Housing", spent: "$1,393.88", total: "$2,000", pct: 70, color: "bg-chart-housing", bg: "bg-blue-100 text-blue-700" },
  { icon: Utensils, name: "Food & Dining", spent: "$796.50", total: "$1,000", pct: 80, color: "bg-chart-food", bg: "bg-emerald-100 text-emerald-700" },
  { icon: Car, name: "Transport", spent: "$597.38", total: "$800", pct: 75, color: "bg-chart-transport", bg: "bg-amber-100 text-amber-700" },
  { icon: ShoppingBag, name: "Shopping", spent: "$398.25", total: "$600", pct: 66, color: "bg-chart-shopping", bg: "bg-violet-100 text-violet-700" },
  { icon: Gamepad2, name: "Entertainment", spent: "$318.60", total: "$400", pct: 80, color: "bg-chart-entertainment", bg: "bg-pink-100 text-pink-700" },
];

export const BudgetOverview = () => (
  <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] border border-border/60">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-base font-semibold text-foreground">Budget Overview</h3>
      <button className="text-sm text-primary font-medium hover:underline">View All</button>
    </div>
    <ul className="space-y-4">
      {rows.map((r) => (
        <li key={r.name} className="flex items-center gap-3">
          <div className={`h-10 w-10 rounded-full grid place-items-center ${r.bg}`}>
            <r.icon className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-medium text-foreground truncate">{r.name}</p>
            </div>
            <p className="text-xs text-muted-foreground">{r.spent} / {r.total}</p>
          </div>
          <div className="flex items-center gap-3 w-1/2">
            <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
              <div className={`${r.color} h-full rounded-full`} style={{ width: `${r.pct}%` }} />
            </div>
            <span className="text-sm font-medium text-foreground tabular-nums w-10 text-right">{r.pct}%</span>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default BudgetOverview;
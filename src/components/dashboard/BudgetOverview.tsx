import { Home, Utensils, Car, ShoppingBag, Gamepad2, MoreHorizontal, LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useFinance, inRange, fmtMoney } from "@/store/finance-store";
import { useMemo } from "react";

const meta: Record<string, { icon: LucideIcon; bg: string; color: string }> = {
  Housing: { icon: Home, bg: "bg-blue-100 text-blue-700", color: "bg-chart-housing" },
  "Food & Dining": { icon: Utensils, bg: "bg-emerald-100 text-emerald-700", color: "bg-chart-food" },
  Transport: { icon: Car, bg: "bg-amber-100 text-amber-700", color: "bg-chart-transport" },
  Shopping: { icon: ShoppingBag, bg: "bg-violet-100 text-violet-700", color: "bg-chart-shopping" },
  Entertainment: { icon: Gamepad2, bg: "bg-pink-100 text-pink-700", color: "bg-chart-entertainment" },
  Others: { icon: MoreHorizontal, bg: "bg-zinc-100 text-zinc-700", color: "bg-chart-others" },
};

export const BudgetOverview = () => {
  const { budgets, transactions, range } = useFinance();

  const rows = useMemo(() => {
    return budgets.map((b) => {
      const spent = transactions
        .filter((t) => t.type === "expense" && t.category === b.category && inRange(t.date, range))
        .reduce((a, t) => a + t.amount, 0);
      const pct = Math.min(100, Math.round((spent / b.limit) * 100));
      const m = meta[b.category] ?? meta.Others;
      return { ...b, spent, pct, ...m };
    });
  }, [budgets, transactions, range]);

  return (
    <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] border border-border/60">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-foreground">Budget Overview</h3>
        <Link to="/budget" className="text-sm text-primary font-medium hover:underline">View All</Link>
      </div>
      <ul className="space-y-4">
        {rows.map((r) => (
          <li key={r.category} className="flex items-center gap-3">
            <div className={`h-10 w-10 rounded-full grid place-items-center ${r.bg}`}>
              <r.icon className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{r.category}</p>
              <p className="text-xs text-muted-foreground">{fmtMoney(r.spent)} / {fmtMoney(r.limit)}</p>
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
};

export default BudgetOverview;
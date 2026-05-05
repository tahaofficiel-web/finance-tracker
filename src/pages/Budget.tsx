import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { useFinance, inRange, fmtMoney } from "@/store/finance-store";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { TransactionRow } from "@/components/dashboard/RecentTransactions";
import { cn } from "@/lib/utils";

const Budget = () => {
  const { budgets, transactions, range } = useFinance();
  const [openCat, setOpenCat] = useState<string | null>(null);

  const rows = useMemo(() => {
    return budgets.map((b) => {
      const items = transactions.filter((t) => t.type === "expense" && t.category === b.category && inRange(t.date, range));
      const spent = items.reduce((a, t) => a + t.amount, 0);
      const pct = Math.min(100, Math.round((spent / b.limit) * 100));
      return { ...b, spent, pct, items };
    });
  }, [budgets, transactions, range]);

  const active = rows.find((r) => r.category === openCat);

  return (
    <AppLayout title="Budget" subtitle="Spending limits and progress per category.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rows.map((r) => {
          const over = r.pct >= 100;
          const warn = r.pct >= 80 && !over;
          return (
            <button key={r.category} onClick={() => setOpenCat(r.category)}
              className="text-left rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] border border-border/60 hover:border-primary/50 transition">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{r.category}</h3>
                <span className={cn("text-xs font-medium px-2 py-1 rounded-md",
                  over ? "bg-danger/10 text-danger" : warn ? "bg-warning/10 text-warning" : "bg-success/10 text-success")}>
                  {r.pct}%
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{fmtMoney(r.spent)} of {fmtMoney(r.limit)}</p>
              <div className="mt-3 h-2 rounded-full bg-secondary overflow-hidden">
                <div className={cn("h-full rounded-full",
                  over ? "bg-danger" : warn ? "bg-warning" : "bg-success")}
                  style={{ width: `${r.pct}%` }} />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{r.items.length} transactions • Click to view details</p>
            </button>
          );
        })}
      </div>

      <Dialog open={!!openCat} onOpenChange={(o) => !o && setOpenCat(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{active?.category} • {active && fmtMoney(active.spent)} / {active && fmtMoney(active.limit)}</DialogTitle></DialogHeader>
          <ul className="divide-y divide-border max-h-96 overflow-y-auto">
            {active?.items.sort((a,b) => b.date.localeCompare(a.date)).map((t) => <TransactionRow key={t.id} t={t} />)}
            {active && active.items.length === 0 && <li className="py-6 text-center text-sm text-muted-foreground">No transactions in this period.</li>}
          </ul>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
};

export default Budget;
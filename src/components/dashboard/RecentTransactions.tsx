import { Coffee, Wallet, Car, ShoppingBag, Film } from "lucide-react";
import { cn } from "@/lib/utils";

const tx = [
  { name: "Starbucks", date: "May 31, 2024", cat: "Food & Dining", amount: "-$5.75", neg: true, icon: Coffee, bg: "bg-emerald-100 text-emerald-700" },
  { name: "Salary", date: "May 31, 2024", cat: "Income", amount: "+$4,500.00", neg: false, icon: Wallet, bg: "bg-blue-100 text-blue-700" },
  { name: "Uber", date: "May 30, 2024", cat: "Transport", amount: "-$18.90", neg: true, icon: Car, bg: "bg-zinc-900 text-white" },
  { name: "Amazon", date: "May 29, 2024", cat: "Shopping", amount: "-$129.99", neg: true, icon: ShoppingBag, bg: "bg-orange-100 text-orange-700" },
  { name: "Netflix", date: "May 28, 2024", cat: "Entertainment", amount: "-$15.49", neg: true, icon: Film, bg: "bg-red-100 text-red-700" },
];

export const RecentTransactions = () => (
  <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] border border-border/60">
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-base font-semibold text-foreground">Recent Transactions</h3>
      <button className="text-sm text-primary font-medium hover:underline">View All</button>
    </div>
    <ul className="divide-y divide-border/60">
      {tx.map((t) => (
        <li key={t.name} className="flex items-center gap-3 py-3">
          <div className={cn("h-10 w-10 rounded-full grid place-items-center", t.bg)}>
            <t.icon className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground">{t.name}</p>
            <p className="text-xs text-muted-foreground">{t.date} • {t.cat}</p>
          </div>
          <span className={cn("text-sm font-semibold tabular-nums", t.neg ? "text-danger" : "text-success")}>{t.amount}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default RecentTransactions;
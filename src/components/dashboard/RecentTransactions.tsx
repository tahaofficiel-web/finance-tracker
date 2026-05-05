import { Wallet, Home, Utensils, Car, ShoppingBag, Gamepad2, MoreHorizontal, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { useFinance, inRange, fmtMoney } from "@/store/finance-store";
import { Category, Transaction } from "@/lib/finance-types";
import { format, parseISO } from "date-fns";

const iconFor: Record<Category, { icon: LucideIcon; bg: string }> = {
  Income: { icon: Wallet, bg: "bg-blue-100 text-blue-700" },
  Housing: { icon: Home, bg: "bg-blue-100 text-blue-700" },
  "Food & Dining": { icon: Utensils, bg: "bg-emerald-100 text-emerald-700" },
  Transport: { icon: Car, bg: "bg-amber-100 text-amber-700" },
  Shopping: { icon: ShoppingBag, bg: "bg-violet-100 text-violet-700" },
  Entertainment: { icon: Gamepad2, bg: "bg-pink-100 text-pink-700" },
  Others: { icon: MoreHorizontal, bg: "bg-zinc-100 text-zinc-700" },
};

export const TransactionRow = ({ t }: { t: Transaction }) => {
  const cfg = iconFor[t.category];
  const Icon = cfg.icon;
  const neg = t.type === "expense";
  return (
    <li className="flex items-center gap-3 py-3">
      <div className={cn("h-10 w-10 rounded-full grid place-items-center", cfg.bg)}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{t.name}</p>
        <p className="text-xs text-muted-foreground">{format(parseISO(t.date), "MMM d, yyyy")} • {t.category}</p>
      </div>
      <span className={cn("text-sm font-semibold tabular-nums", neg ? "text-danger" : "text-success")}>
        {neg ? "-" : "+"}{fmtMoney(t.amount)}
      </span>
    </li>
  );
};

export const RecentTransactions = () => {
  const { transactions, range } = useFinance();
  const recent = transactions
    .filter((t) => inRange(t.date, range))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] border border-border/60">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-semibold text-foreground">Recent Transactions</h3>
        <Link to="/transactions" className="text-sm text-primary font-medium hover:underline">View All</Link>
      </div>
      <ul className="divide-y divide-border/60">
        {recent.map((t) => <TransactionRow key={t.id} t={t} />)}
        {recent.length === 0 && <li className="py-6 text-sm text-muted-foreground text-center">No transactions in this period.</li>}
      </ul>
    </div>
  );
};

export default RecentTransactions;
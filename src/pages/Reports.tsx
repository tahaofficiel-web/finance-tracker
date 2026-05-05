import AppLayout from "@/components/layout/AppLayout";
import CashFlowChart from "@/components/dashboard/CashFlowChart";
import ExpenseBreakdown from "@/components/dashboard/ExpenseBreakdown";
import { useFinance, inRange, fmtMoney } from "@/store/finance-store";
import { useMemo } from "react";

const Reports = () => {
  const { transactions, range } = useFinance();
  const cur = useMemo(() => transactions.filter((t) => inRange(t.date, range)), [transactions, range]);
  const income = cur.filter((t) => t.type === "income").reduce((a, t) => a + t.amount, 0);
  const expenses = cur.filter((t) => t.type === "expense").reduce((a, t) => a + t.amount, 0);
  const savingsRate = income > 0 ? Math.max(0, ((income - expenses) / income) * 100) : 0;

  return (
    <AppLayout title="Reports" subtitle="Trends and insights for the selected period.">
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-card p-5 border border-border/60 shadow-[var(--shadow-card)]">
          <p className="text-sm text-muted-foreground">Income</p>
          <p className="text-2xl font-bold mt-2 text-success">{fmtMoney(income)}</p>
        </div>
        <div className="rounded-2xl bg-card p-5 border border-border/60 shadow-[var(--shadow-card)]">
          <p className="text-sm text-muted-foreground">Expenses</p>
          <p className="text-2xl font-bold mt-2 text-danger">{fmtMoney(expenses)}</p>
        </div>
        <div className="rounded-2xl bg-card p-5 border border-border/60 shadow-[var(--shadow-card)]">
          <p className="text-sm text-muted-foreground">Savings Rate</p>
          <p className="text-2xl font-bold mt-2">{savingsRate.toFixed(1)}%</p>
        </div>
      </section>
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <CashFlowChart />
        <ExpenseBreakdown />
      </section>
    </AppLayout>
  );
};

export default Reports;
import { Wallet, ArrowDownToLine, ArrowUpFromLine, PieChart, Plus } from "lucide-react";
import StatCard from "./StatCard";
import CashFlowChart from "./CashFlowChart";
import ExpenseBreakdown from "./ExpenseBreakdown";
import RecentTransactions from "./RecentTransactions";
import BudgetOverview from "./BudgetOverview";
import AppLayout from "@/components/layout/AppLayout";
import { useFinance, inRange, fmtMoney, rangeFromPreset } from "@/store/finance-store";
import { useMemo } from "react";
import TransactionFormDialog from "./TransactionFormDialog";
import { Button } from "@/components/ui/button";

export const Dashboard = () => {
  const { transactions, range } = useFinance();

  const stats = useMemo(() => {
    const cur = transactions.filter((t) => inRange(t.date, range));
    const income = cur.filter((t) => t.type === "income").reduce((a, t) => a + t.amount, 0);
    const expenses = cur.filter((t) => t.type === "expense").reduce((a, t) => a + t.amount, 0);
    const balance = income - expenses;
    const savings = balance;

    // Compare vs last month
    const lm = rangeFromPreset("last-month");
    const prev = transactions.filter((t) => inRange(t.date, lm));
    const prevIncome = prev.filter((t) => t.type === "income").reduce((a, t) => a + t.amount, 0);
    const prevExpenses = prev.filter((t) => t.type === "expense").reduce((a, t) => a + t.amount, 0);
    const prevBalance = prevIncome - prevExpenses;

    const pct = (a: number, b: number) => (b === 0 ? 0 : ((a - b) / Math.abs(b)) * 100);
    return {
      income, expenses, balance, savings,
      incomeDelta: pct(income, prevIncome),
      expensesDelta: pct(expenses, prevExpenses),
      balanceDelta: pct(balance, prevBalance),
      savingsDelta: pct(savings, prevBalance),
    };
  }, [transactions, range]);

  const fmtPct = (n: number) => `${Math.abs(n).toFixed(1)}%`;

  return (
    <AppLayout
      title="Overview"
      subtitle="Welcome back, John! Here's your financial summary."
      actions={
        <TransactionFormDialog
          trigger={<Button><Plus className="h-4 w-4" /> Add</Button>}
        />
      }
    >
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Balance" value={fmtMoney(stats.balance)} delta={fmtPct(stats.balanceDelta)} trend={stats.balanceDelta >= 0 ? "up" : "down"} icon={Wallet} iconBg="bg-blue-100" iconColor="text-blue-600" />
        <StatCard label="Total Income" value={fmtMoney(stats.income)} delta={fmtPct(stats.incomeDelta)} trend={stats.incomeDelta >= 0 ? "up" : "down"} icon={ArrowDownToLine} iconBg="bg-emerald-100" iconColor="text-emerald-600" />
        <StatCard label="Total Expenses" value={fmtMoney(stats.expenses)} delta={fmtPct(stats.expensesDelta)} trend={stats.expensesDelta <= 0 ? "up" : "down"} icon={ArrowUpFromLine} iconBg="bg-red-100" iconColor="text-red-600" />
        <StatCard label="Net Savings" value={fmtMoney(stats.savings)} delta={fmtPct(stats.savingsDelta)} trend={stats.savingsDelta >= 0 ? "up" : "down"} icon={PieChart} iconBg="bg-amber-100" iconColor="text-amber-600" />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <CashFlowChart />
        <ExpenseBreakdown />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <RecentTransactions />
        <BudgetOverview />
      </section>
    </AppLayout>
  );
};

export default Dashboard;
import { Bell, Calendar, Wallet, ArrowDownToLine, ArrowUpFromLine, PieChart } from "lucide-react";
import Sidebar from "./Sidebar";
import StatCard from "./StatCard";
import CashFlowChart from "./CashFlowChart";
import ExpenseBreakdown from "./ExpenseBreakdown";
import RecentTransactions from "./RecentTransactions";
import BudgetOverview from "./BudgetOverview";

export const Dashboard = () => (
  <div className="min-h-screen flex bg-background text-foreground font-sans">
    <Sidebar />

    <main className="flex-1 p-6 lg:p-8 space-y-6 overflow-x-hidden">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
          <p className="text-sm text-muted-foreground mt-1">Welcome back, John! Here's your financial summary.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 text-sm shadow-sm hover:bg-secondary transition">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            May 1 – May 31, 2024
          </button>
          <button className="relative h-10 w-10 grid place-items-center rounded-full bg-card border border-border shadow-sm hover:bg-secondary transition">
            <Bell className="h-4 w-4 text-foreground" />
            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-danger text-[10px] font-bold text-white grid place-items-center">3</span>
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Balance" value="$12,540.75" delta="8.5%" trend="up" icon={Wallet} iconBg="bg-blue-100" iconColor="text-blue-600" />
        <StatCard label="Total Income" value="$6,750.00" delta="12.3%" trend="up" icon={ArrowDownToLine} iconBg="bg-emerald-100" iconColor="text-emerald-600" />
        <StatCard label="Total Expenses" value="$3,982.50" delta="5.2%" trend="down" icon={ArrowUpFromLine} iconBg="bg-red-100" iconColor="text-red-600" />
        <StatCard label="Net Savings" value="$2,767.50" delta="20.8%" trend="up" icon={PieChart} iconBg="bg-amber-100" iconColor="text-amber-600" />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <CashFlowChart />
        <ExpenseBreakdown />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <RecentTransactions />
        <BudgetOverview />
      </section>
    </main>
  </div>
);

export default Dashboard;
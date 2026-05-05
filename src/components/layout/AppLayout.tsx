import { ReactNode } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import DateRangeSelector from "@/components/dashboard/DateRangeSelector";
import NotificationsButton from "@/components/dashboard/NotificationsButton";
import { useFinance } from "@/store/finance-store";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface Props {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  showRange?: boolean;
}

export const AppLayout = ({ title, subtitle, actions, children, showRange = true }: Props) => {
  const location = useLocation();
  useEffect(() => {
    localStorage.setItem("fintrack:lastPath", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex bg-background text-foreground font-sans">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 space-y-6 overflow-x-hidden">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
            {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {actions}
            {showRange && <DateRangeSelector />}
            <NotificationsButton />
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

export default AppLayout;
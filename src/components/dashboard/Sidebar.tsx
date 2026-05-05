import { Home, ArrowLeftRight, PieChart, FileText, Target, Building2, Tag, Settings, ChevronDown, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavLink } from "react-router-dom";

const nav = [
  { icon: Home, label: "Overview", to: "/" },
  { icon: ArrowLeftRight, label: "Transactions", to: "/transactions" },
  { icon: PieChart, label: "Budget", to: "/budget" },
  { icon: FileText, label: "Reports", to: "/reports" },
  { icon: Target, label: "Goals", to: "/goals" },
  { icon: Building2, label: "Account", to: "/account" },
  { icon: Tag, label: "Categories", to: "/categories" },
  { icon: Settings, label: "Settings", to: "/settings" },
];

export const Sidebar = () => (
  <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-sidebarx-bg text-sidebarx-fg p-5 min-h-screen">
    <div className="flex items-center gap-2 px-2 mb-10">
      <div className="h-9 w-9 rounded-lg bg-sidebarx-active grid place-items-center text-primary-foreground font-bold">F</div>
      <span className="text-xl font-semibold tracking-tight text-white">FinTrack</span>
    </div>

    <nav className="flex flex-col gap-1">
      {nav.map((item) => (
        <NavLink
          key={item.label}
          to={item.to}
          end={item.to === "/"}
          className={({ isActive }) => cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
            isActive
              ? "bg-sidebarx-active text-primary-foreground shadow-sm"
              : "text-sidebarx-muted hover:text-white hover:bg-white/5",
          )}
        >
          <item.icon size={18} />
          {item.label}
        </NavLink>
      ))}
    </nav>

    <div className="mt-auto space-y-4">
      <div className="rounded-xl bg-white/[0.04] border border-white/5 p-4 relative overflow-hidden">
        <div className="absolute -top-6 -right-6 h-20 w-20 rounded-full bg-sidebarx-active/30 blur-2xl" />
        <div className="h-9 w-9 rounded-lg bg-sidebarx-active/20 grid place-items-center mb-3">
          <ShieldCheck className="h-5 w-5 text-sidebarx-active" />
        </div>
        <p className="text-sm font-semibold text-white">Upgrade to Premium</p>
        <p className="text-xs text-sidebarx-muted mt-1 leading-relaxed">Unlock advanced reports, custom categories and more.</p>
        <button className="mt-3 w-full rounded-lg bg-sidebarx-active text-primary-foreground text-sm font-medium py-2 hover:opacity-90 transition">
          Upgrade Now
        </button>
      </div>

      <div className="flex items-center gap-3 px-2 py-2 border-t border-white/5 pt-4">
        <img
          src="https://i.pravatar.cc/64?img=12"
          alt="John Doe avatar"
          className="h-9 w-9 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white truncate">John Doe</p>
          <p className="text-xs text-sidebarx-muted truncate">john.doe@email.com</p>
        </div>
        <ChevronDown className="h-4 w-4 text-sidebarx-muted" />
      </div>
    </div>
  </aside>
);

export default Sidebar;
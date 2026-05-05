import { ArrowUp, ArrowDown, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
}

export const StatCard = ({ label, value, delta, trend, icon: Icon, iconBg, iconColor }: Props) => (
  <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] border border-border/60">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold tracking-tight mt-2 text-foreground">{value}</p>
      </div>
      <div className={cn("h-10 w-10 rounded-xl grid place-items-center", iconBg)}>
        <Icon className={cn("h-5 w-5", iconColor)} />
      </div>
    </div>
    <div className="flex items-center gap-1.5 mt-4 text-sm">
      {trend === "up" ? (
        <ArrowUp className="h-3.5 w-3.5 text-success" />
      ) : (
        <ArrowDown className="h-3.5 w-3.5 text-danger" />
      )}
      <span className={cn("font-semibold", trend === "up" ? "text-success" : "text-danger")}>{delta}</span>
      <span className="text-muted-foreground">vs last month</span>
    </div>
  </div>
);

export default StatCard;
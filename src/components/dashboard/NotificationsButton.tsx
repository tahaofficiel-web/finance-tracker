import { Bell, Check, CheckCheck } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useFinance } from "@/store/finance-store";
import { format, parseISO } from "date-fns";
import { cn } from "@/lib/utils";

export const NotificationsButton = () => {
  const { notifications, markNotificationRead, markAllRead } = useFinance();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="relative h-10 w-10 grid place-items-center rounded-full bg-card border border-border shadow-sm hover:bg-secondary transition" aria-label="Notifications">
          <Bell className="h-4 w-4 text-foreground" />
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-danger text-[10px] font-bold text-white grid place-items-center">
              {unread}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h4 className="text-sm font-semibold">Notifications</h4>
          <button onClick={markAllRead} className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
            <CheckCheck className="h-3.5 w-3.5" /> Mark all read
          </button>
        </div>
        <ul className="max-h-80 overflow-y-auto divide-y divide-border">
          {notifications.length === 0 && <li className="p-4 text-sm text-muted-foreground">No notifications</li>}
          {notifications.map((n) => (
            <li key={n.id} className={cn("p-3 flex gap-3 hover:bg-secondary/60 transition", !n.read && "bg-primary/5")}>
              <div className={cn("mt-1 h-2 w-2 rounded-full shrink-0", n.read ? "bg-muted-foreground/30" : "bg-primary")} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{n.title}</p>
                {n.body && <p className="text-xs text-muted-foreground mt-0.5">{n.body}</p>}
                <p className="text-[10px] text-muted-foreground mt-1">{format(parseISO(n.date), "MMM d, yyyy")}</p>
              </div>
              <button
                onClick={() => markNotificationRead(n.id, !n.read)}
                className="text-xs text-muted-foreground hover:text-primary"
                aria-label="Toggle read"
              >
                <Check className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
};

export default NotificationsButton;
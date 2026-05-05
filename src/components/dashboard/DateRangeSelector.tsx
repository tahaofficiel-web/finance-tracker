import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useFinance, rangeFromPreset } from "@/store/finance-store";
import { format, parseISO } from "date-fns";
import { cn } from "@/lib/utils";
import type { RangePreset } from "@/lib/finance-types";

const presets: { id: RangePreset; label: string }[] = [
  { id: "this-month", label: "This Month" },
  { id: "last-month", label: "Last Month" },
  { id: "two-months-ago", label: "2 Months Ago" },
];

export const DateRangeSelector = () => {
  const { range, setRange, setPreset } = useFinance();

  const from = parseISO(range.from);
  const to = parseISO(range.to);
  const label = `${format(from, "MMM d")} – ${format(to, "MMM d, yyyy")}`;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="gap-2 bg-card">
          <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          {label}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <div className="p-3 border-b border-border flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p.id}
              onClick={() => setPreset(p.id)}
              className={cn(
                "text-xs px-3 py-1.5 rounded-md border transition",
                range.preset === p.id ? "bg-primary text-primary-foreground border-primary" : "bg-secondary text-foreground border-border hover:bg-muted",
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
        <Calendar
          mode="range"
          defaultMonth={from}
          selected={{ from, to }}
          onSelect={(r) => {
            if (r?.from && r?.to) {
              setRange({
                from: r.from.toISOString().slice(0, 10),
                to: r.to.toISOString().slice(0, 10),
                preset: "custom",
              });
            }
          }}
          numberOfMonths={1}
          className={cn("p-3 pointer-events-auto")}
        />
      </PopoverContent>
    </Popover>
  );
};

export default DateRangeSelector;
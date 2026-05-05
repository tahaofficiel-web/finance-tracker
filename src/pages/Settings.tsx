import AppLayout from "@/components/layout/AppLayout";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { CURRENCIES, Language, ThemeMode } from "@/lib/finance-types";
import { useFinance } from "@/store/finance-store";
import { Moon, Sun } from "lucide-react";
import { toast } from "sonner";

const LANGUAGES: { code: Language; label: string }[] = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "hu", label: "Magyar" },
];

const Settings = () => {
  const { settings, updateSettings } = useFinance();

  return (
    <AppLayout title="Settings" subtitle="Customize how FinTrack looks and behaves." showRange={false}>
      <section className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)] border border-border/60 space-y-6 max-w-3xl">
        <Row title="Currency" desc="Used across the app for all amounts.">
          <Select value={settings.currency} onValueChange={(v) => { updateSettings({ currency: v }); toast.success("Currency updated"); }}>
            <SelectTrigger className="w-56"><SelectValue /></SelectTrigger>
            <SelectContent>{CURRENCIES.map((c) => <SelectItem key={c.code} value={c.code}>{c.symbol} — {c.label}</SelectItem>)}</SelectContent>
          </Select>
        </Row>

        <Row title="Theme" desc="Switch between light and dark mode.">
          <div className="flex items-center gap-3">
            <Sun className="h-4 w-4 text-muted-foreground" />
            <Switch checked={settings.theme === "dark"}
              onCheckedChange={(checked) => updateSettings({ theme: (checked ? "dark" : "light") as ThemeMode })} />
            <Moon className="h-4 w-4 text-muted-foreground" />
          </div>
        </Row>

        <Row title="Language" desc="Display language (UI translation coming soon).">
          <Select value={settings.language} onValueChange={(v) => updateSettings({ language: v as Language })}>
            <SelectTrigger className="w-56"><SelectValue /></SelectTrigger>
            <SelectContent>{LANGUAGES.map((l) => <SelectItem key={l.code} value={l.code}>{l.label}</SelectItem>)}</SelectContent>
          </Select>
        </Row>

        <Row title="Notifications" desc="Receive reminders and budget alerts.">
          <Switch checked={settings.notificationsEnabled}
            onCheckedChange={(checked) => updateSettings({ notificationsEnabled: checked })} />
        </Row>

        <Row title="Budget warning limit" desc={`Alert when spending reaches ${settings.budgetWarningPct}% of any budget.`}>
          <div className="w-64">
            <Slider min={50} max={100} step={5} value={[settings.budgetWarningPct]}
              onValueChange={(v) => updateSettings({ budgetWarningPct: v[0] })} />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>50%</span><span className="font-semibold text-foreground">{settings.budgetWarningPct}%</span><span>100%</span>
            </div>
          </div>
        </Row>
      </section>
    </AppLayout>
  );
};

const Row = ({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) => (
  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-border last:border-b-0 last:pb-0">
    <div>
      <Label className="text-base font-medium">{title}</Label>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </div>
    <div>{children}</div>
  </div>
);

export default Settings;
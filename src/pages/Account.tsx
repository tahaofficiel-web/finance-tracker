import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CURRENCIES } from "@/lib/finance-types";
import { fmtMoney, inRange, useFinance } from "@/store/finance-store";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { RefreshCcw, Save, Wallet, ArrowDownToLine, ArrowUpFromLine } from "lucide-react";

const COUNTRIES = ["United States", "United Kingdom", "Canada", "Germany", "France", "Hungary", "Spain", "Italy", "Japan", "Australia"];

const Account = () => {
  const { profile, settings, updateProfile, updateSettings, transactions, range, resetMonth } = useFinance();
  const [form, setForm] = useState(profile);
  const [currency, setCurrency] = useState(settings.currency);

  const stats = useMemo(() => {
    const cur = transactions.filter((t) => inRange(t.date, range));
    const income = cur.filter((t) => t.type === "income").reduce((a, t) => a + t.amount, 0);
    const expenses = cur.filter((t) => t.type === "expense").reduce((a, t) => a + t.amount, 0);
    return { income, expenses, balance: income - expenses };
  }, [transactions, range]);

  const save = () => {
    updateProfile(form);
    updateSettings({ currency });
    toast.success("Profile updated");
  };

  return (
    <AppLayout title="Account" subtitle="Manage your profile, income and monthly summary." showRange={false}>
      <section className="grid gap-4 sm:grid-cols-3">
        <SummaryCard label="Total Income" value={fmtMoney(stats.income, currency)} icon={ArrowDownToLine} tone="text-emerald-600 bg-emerald-100" />
        <SummaryCard label="Total Expenses" value={fmtMoney(stats.expenses, currency)} icon={ArrowUpFromLine} tone="text-red-600 bg-red-100" />
        <SummaryCard label="Remaining" value={fmtMoney(stats.balance, currency)} icon={Wallet} tone="text-blue-600 bg-blue-100" />
      </section>

      <section className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)] border border-border/60 space-y-5">
        <h3 className="font-semibold text-lg">Profile</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Full name"><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
          <Field label="Email"><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
          <Field label="Country">
            <Select value={form.country} onValueChange={(v) => setForm({ ...form, country: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{COUNTRIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
          <Field label="Currency">
            <Select value={currency} onValueChange={setCurrency}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{CURRENCIES.map((c) => <SelectItem key={c.code} value={c.code}>{c.symbol} — {c.label}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
          <Field label="Monthly income">
            <Input type="number" min="0" step="50" value={form.monthlyIncome}
              onChange={(e) => setForm({ ...form, monthlyIncome: Math.max(0, Number(e.target.value) || 0) })} />
          </Field>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button onClick={save}><Save className="h-4 w-4" /> Save changes</Button>
          <Button variant="outline" onClick={() => {
            if (confirm("Clear all transactions for this month? History from previous months is kept.")) {
              resetMonth();
              toast.success("This month has been reset");
            }
          }}>
            <RefreshCcw className="h-4 w-4" /> Reset this month
          </Button>
        </div>
      </section>
    </AppLayout>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="grid gap-2">
    <Label className="text-sm">{label}</Label>
    {children}
  </div>
);

const SummaryCard = ({ label, value, icon: Icon, tone }: { label: string; value: string; icon: any; tone: string }) => (
  <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] border border-border/60 flex items-center gap-4">
    <div className={`h-11 w-11 rounded-full grid place-items-center ${tone}`}><Icon className="h-5 w-5" /></div>
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold tabular-nums">{value}</p>
    </div>
  </div>
);

export default Account;
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFinance, useCurrency } from "@/store/finance-store";
import { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Plus, Trash2, Target, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { Goal } from "@/lib/finance-types";

function requiredMonthlyForTarget(target: number, current: number, years: number, annualReturnPct: number) {
  const months = Math.max(1, years * 12);
  const r = annualReturnPct / 100 / 12;
  const fvCurrent = current * Math.pow(1 + r, months);
  const remaining = Math.max(0, target - fvCurrent);
  if (r === 0) return remaining / months;
  // PMT for ordinary annuity
  return (remaining * r) / (Math.pow(1 + r, months) - 1);
}

function projectGrowth(initial: number, monthly: number, years: number, annualReturnPct: number) {
  const months = years * 12;
  const r = annualReturnPct / 100 / 12;
  const data: { year: number; value: number }[] = [{ year: 0, value: initial }];
  let v = initial;
  for (let m = 1; m <= months; m++) {
    v = v * (1 + r) + monthly;
    if (m % 12 === 0) data.push({ year: m / 12, value: Math.round(v) });
  }
  return data;
}

const Goals = () => {
  const { goals, addGoal, updateGoal, deleteGoal } = useFinance();
  const { fmt, symbol } = useCurrency();

  // Investment simulator
  const [initial, setInitial] = useState(5000);
  const [monthly, setMonthly] = useState(500);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(20);
  const projection = useMemo(() => projectGrowth(initial, monthly, years, rate), [initial, monthly, years, rate]);
  const finalAmount = projection[projection.length - 1]?.value ?? 0;

  // New goal form
  const [newGoal, setNewGoal] = useState<Omit<Goal, "id">>({
    name: "", targetAmount: 10000, years: 5, monthlyContribution: 200, currentSaved: 0, annualReturn: 5,
  });

  return (
    <AppLayout title="Goals" subtitle="Plan, save and simulate your financial future." showRange={false}>
      {/* Investment simulator */}
      <section className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)] border border-border/60">
        <div className="flex items-center gap-2 mb-1"><TrendingUp className="h-5 w-5 text-primary" /><h3 className="font-semibold text-lg">Investment Growth Simulator</h3></div>
        <p className="text-sm text-muted-foreground mb-5">See how your money could grow with consistent investing.</p>
        <div className="grid gap-4 md:grid-cols-4">
          <Field label={`Initial (${symbol})`}><Input type="number" min="0" value={initial} onChange={(e) => setInitial(Number(e.target.value) || 0)} /></Field>
          <Field label={`Monthly (${symbol})`}><Input type="number" min="0" value={monthly} onChange={(e) => setMonthly(Number(e.target.value) || 0)} /></Field>
          <Field label="Annual return">
            <Select value={String(rate)} onValueChange={(v) => setRate(Number(v))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{[3, 5, 7, 10, 12].map((r) => <SelectItem key={r} value={String(r)}>{r}%</SelectItem>)}</SelectContent>
            </Select>
          </Field>
          <Field label="Years"><Input type="number" min="1" max="50" value={years} onChange={(e) => setYears(Math.min(50, Math.max(1, Number(e.target.value) || 1)))} /></Field>
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl bg-primary/5 border border-primary/20 p-4">
            <p className="text-xs text-muted-foreground">Estimated final amount</p>
            <p className="text-2xl font-bold text-primary tabular-nums">{fmt(finalAmount)}</p>
            <p className="text-xs text-muted-foreground mt-1">After {years} years at {rate}% / year</p>
          </div>
          <div className="lg:col-span-2 h-56 rounded-xl bg-secondary/40 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projection} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
                <defs>
                  <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false}
                  tickFormatter={(v) => v >= 1000 ? `${symbol}${(v/1000).toFixed(0)}k` : `${symbol}${v}`} />
                <Tooltip formatter={(v: number) => fmt(v)} contentStyle={{ borderRadius: 12, border: "1px solid hsl(var(--border))", fontSize: 12 }} />
                <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#g)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Goals list + Calculator */}
      <section className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)] border border-border/60">
        <div className="flex items-center gap-2 mb-1"><Target className="h-5 w-5 text-primary" /><h3 className="font-semibold text-lg">Savings Goals</h3></div>
        <p className="text-sm text-muted-foreground mb-5">Track progress and see how much you need to save each month.</p>

        <div className="grid gap-4 md:grid-cols-2">
          {goals.map((g) => {
            const pct = Math.min(100, (g.currentSaved / Math.max(1, g.targetAmount)) * 100);
            const required = requiredMonthlyForTarget(g.targetAmount, g.currentSaved, g.years, g.annualReturn);
            const onTrack = g.monthlyContribution >= required;
            return (
              <div key={g.id} className="rounded-xl border border-border p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-semibold">{g.name}</h4>
                    <p className="text-xs text-muted-foreground">{fmt(g.currentSaved)} of {fmt(g.targetAmount)} • {g.years}y</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => deleteGoal(g.id)} aria-label="Delete goal"><Trash2 className="h-4 w-4 text-danger" /></Button>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Your monthly</p>
                    <Input type="number" min="0" className="h-8" value={g.monthlyContribution}
                      onChange={(e) => updateGoal(g.id, { monthlyContribution: Number(e.target.value) || 0 })} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Saved so far</p>
                    <Input type="number" min="0" className="h-8" value={g.currentSaved}
                      onChange={(e) => updateGoal(g.id, { currentSaved: Number(e.target.value) || 0 })} />
                  </div>
                </div>
                <p className={`text-xs font-medium ${onTrack ? "text-success" : "text-warning"}`}>
                  {onTrack ? "✓ On track" : `Save ${fmt(required)}/mo to reach goal`}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-xl border border-dashed border-border p-4">
          <h4 className="font-semibold mb-3 flex items-center gap-2"><Plus className="h-4 w-4" /> Add new goal</h4>
          <div className="grid gap-3 md:grid-cols-3">
            <Field label="Name"><Input value={newGoal.name} placeholder="e.g. New car" onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })} /></Field>
            <Field label={`Target (${symbol})`}><Input type="number" value={newGoal.targetAmount} onChange={(e) => setNewGoal({ ...newGoal, targetAmount: Number(e.target.value) || 0 })} /></Field>
            <Field label="Years"><Input type="number" value={newGoal.years} onChange={(e) => setNewGoal({ ...newGoal, years: Number(e.target.value) || 1 })} /></Field>
            <Field label={`Monthly (${symbol})`}><Input type="number" value={newGoal.monthlyContribution} onChange={(e) => setNewGoal({ ...newGoal, monthlyContribution: Number(e.target.value) || 0 })} /></Field>
            <Field label={`Already saved (${symbol})`}><Input type="number" value={newGoal.currentSaved} onChange={(e) => setNewGoal({ ...newGoal, currentSaved: Number(e.target.value) || 0 })} /></Field>
            <Field label="Expected return %"><Input type="number" value={newGoal.annualReturn} onChange={(e) => setNewGoal({ ...newGoal, annualReturn: Number(e.target.value) || 0 })} /></Field>
          </div>
          <Button className="mt-4" onClick={() => {
            if (!newGoal.name.trim()) { toast.error("Please name your goal"); return; }
            addGoal(newGoal);
            toast.success("Goal added");
            setNewGoal({ name: "", targetAmount: 10000, years: 5, monthlyContribution: 200, currentSaved: 0, annualReturn: 5 });
          }}><Plus className="h-4 w-4" /> Add goal</Button>
        </div>
      </section>
    </AppLayout>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="grid gap-1.5">
    <Label className="text-xs text-muted-foreground">{label}</Label>
    {children}
  </div>
);

export default Goals;
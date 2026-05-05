import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFinance, inRange, useCurrency } from "@/store/finance-store";
import { useMemo, useState } from "react";
import { Pencil, Plus, Trash2, Check, X } from "lucide-react";
import { toast } from "sonner";

const PRESET_COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ec4899", "#8b5cf6", "#06b6d4", "#ef4444", "#94a3b8"];

const Categories = () => {
  const { categories, addCategory, updateCategory, deleteCategory, transactions, range } = useFinance();
  const { fmt, symbol } = useCurrency();

  const [name, setName] = useState("");
  const [color, setColor] = useState(PRESET_COLORS[0]);
  const [limit, setLimit] = useState<number>(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<{ name: string; color: string; limit: number }>({ name: "", color: "", limit: 0 });

  const rows = useMemo(() => {
    const inP = transactions.filter((t) => t.type === "expense" && inRange(t.date, range));
    const max = Math.max(1, ...categories.map((c) => inP.filter((t) => t.category === (c.name as any)).reduce((a, t) => a + t.amount, 0)));
    return categories.map((c) => {
      const spent = inP.filter((t) => t.category === (c.name as any)).reduce((a, t) => a + t.amount, 0);
      return { ...c, spent, barPct: (spent / max) * 100, limitPct: c.limit > 0 ? Math.min(100, (spent / c.limit) * 100) : 0 };
    });
  }, [categories, transactions, range]);

  const startEdit = (id: string) => {
    const c = categories.find((x) => x.id === id)!;
    setEditingId(id);
    setEditDraft({ name: c.name, color: c.color, limit: c.limit });
  };

  return (
    <AppLayout title="Categories" subtitle="Organize your spending with custom categories.">
      <section className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)] border border-border/60">
        <h3 className="font-semibold text-lg mb-4">Spending by category</h3>
        <ul className="space-y-3">
          {rows.map((r) => (
            <li key={r.id} className="rounded-xl border border-border p-3">
              {editingId === r.id ? (
                <div className="grid gap-2 md:grid-cols-[1fr_auto_140px_auto]">
                  <Input value={editDraft.name} onChange={(e) => setEditDraft({ ...editDraft, name: e.target.value })} />
                  <ColorPicker value={editDraft.color} onChange={(c) => setEditDraft({ ...editDraft, color: c })} />
                  <Input type="number" placeholder="Limit" value={editDraft.limit} onChange={(e) => setEditDraft({ ...editDraft, limit: Number(e.target.value) || 0 })} />
                  <div className="flex gap-1">
                    <Button size="icon" variant="ghost" onClick={() => { updateCategory(r.id, editDraft); setEditingId(null); toast.success("Saved"); }}><Check className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" onClick={() => setEditingId(null)}><X className="h-4 w-4" /></Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="h-8 w-8 rounded-lg shrink-0" style={{ background: r.color }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium truncate">{r.name}</p>
                      <p className="text-sm tabular-nums text-muted-foreground">{fmt(r.spent)}{r.limit > 0 && <span> / {fmt(r.limit)}</span>}</p>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-secondary overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${r.barPct}%`, background: r.color }} />
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => startEdit(r.id)}><Pencil className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" onClick={() => { if (confirm(`Delete "${r.name}"?`)) deleteCategory(r.id); }}><Trash2 className="h-4 w-4 text-danger" /></Button>
                </div>
              )}
            </li>
          ))}
          {rows.length === 0 && <li className="text-sm text-muted-foreground py-6 text-center">No categories yet.</li>}
        </ul>
      </section>

      <section className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)] border border-border/60">
        <h3 className="font-semibold text-lg mb-4">Add category</h3>
        <div className="grid gap-3 md:grid-cols-[1fr_auto_160px_auto]">
          <div className="grid gap-1.5">
            <Label className="text-xs text-muted-foreground">Name</Label>
            <Input placeholder="e.g. Groceries" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-xs text-muted-foreground">Color</Label>
            <ColorPicker value={color} onChange={setColor} />
          </div>
          <div className="grid gap-1.5">
            <Label className="text-xs text-muted-foreground">Monthly limit ({symbol})</Label>
            <Input type="number" min="0" value={limit} onChange={(e) => setLimit(Number(e.target.value) || 0)} />
          </div>
          <div className="flex items-end">
            <Button onClick={() => {
              if (!name.trim()) { toast.error("Name required"); return; }
              addCategory({ name: name.trim(), color, limit });
              setName(""); setLimit(0);
              toast.success("Category added");
            }}><Plus className="h-4 w-4" /> Add</Button>
          </div>
        </div>
      </section>
    </AppLayout>
  );
};

const ColorPicker = ({ value, onChange }: { value: string; onChange: (c: string) => void }) => (
  <div className="flex items-center gap-1.5 h-10">
    {PRESET_COLORS.map((c) => (
      <button key={c} type="button" onClick={() => onChange(c)}
        className={`h-6 w-6 rounded-full border-2 transition ${value === c ? "border-foreground scale-110" : "border-transparent"}`}
        style={{ background: c }} aria-label={`Pick ${c}`} />
    ))}
  </div>
);

export default Categories;
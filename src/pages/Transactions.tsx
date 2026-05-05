import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { useFinance, inRange, fmtMoney } from "@/store/finance-store";
import TransactionFormDialog from "@/components/dashboard/TransactionFormDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES, Transaction } from "@/lib/finance-types";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { format, parseISO } from "date-fns";
import { cn } from "@/lib/utils";

const Transactions = () => {
  const { transactions, range, deleteTransaction } = useFinance();
  const [search, setSearch] = useState("");
  const [type, setType] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    return transactions
      .filter((t) => inRange(t.date, range))
      .filter((t) => (type === "all" ? true : t.type === type))
      .filter((t) => (category === "all" ? true : t.category === category))
      .filter((t) => (search ? t.name.toLowerCase().includes(search.toLowerCase()) : true))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, range, search, type, category]);

  return (
    <AppLayout
      title="Transactions"
      subtitle="All your income and expenses for the selected period."
      actions={
        <TransactionFormDialog trigger={<Button><Plus className="h-4 w-4" /> Add</Button>} />
      }
    >
      <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] border border-border/60 space-y-4">
        <div className="flex flex-wrap gap-3">
          <Input placeholder="Search by name…" value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs" />
          <Select value={type} onValueChange={setType}>
            <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase text-muted-foreground border-b border-border">
                <th className="py-2 pr-4 font-medium">Name</th>
                <th className="py-2 pr-4 font-medium">Date</th>
                <th className="py-2 pr-4 font-medium">Category</th>
                <th className="py-2 pr-4 font-medium text-right">Amount</th>
                <th className="py-2 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t: Transaction) => (
                <tr key={t.id} className="border-b border-border/60 hover:bg-secondary/40">
                  <td className="py-3 pr-4 font-medium">{t.name}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{format(parseISO(t.date), "MMM d, yyyy")}</td>
                  <td className="py-3 pr-4">{t.category}</td>
                  <td className={cn("py-3 pr-4 text-right font-semibold tabular-nums", t.type === "expense" ? "text-danger" : "text-success")}>
                    {t.type === "expense" ? "-" : "+"}{fmtMoney(t.amount)}
                  </td>
                  <td className="py-3 text-right">
                    <div className="flex justify-end gap-1">
                      <TransactionFormDialog
                        initial={t}
                        trigger={<Button variant="ghost" size="icon" aria-label="Edit"><Pencil className="h-4 w-4" /></Button>}
                      />
                      <Button variant="ghost" size="icon" aria-label="Delete" onClick={() => deleteTransaction(t.id)}>
                        <Trash2 className="h-4 w-4 text-danger" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="py-10 text-center text-muted-foreground">No transactions match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
};

export default Transactions;
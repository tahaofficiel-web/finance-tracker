import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES, Transaction, TxType } from "@/lib/finance-types";
import { useFinance } from "@/store/finance-store";

interface Props {
  trigger: React.ReactNode;
  initial?: Transaction;
}

export const TransactionFormDialog = ({ trigger, initial }: Props) => {
  const { addTransaction, updateTransaction } = useFinance();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TxType>("expense");
  const [category, setCategory] = useState<string>("Others");
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));

  useEffect(() => {
    if (open) {
      setName(initial?.name ?? "");
      setAmount(initial ? String(initial.amount) : "");
      setType(initial?.type ?? "expense");
      setCategory(initial?.category ?? "Others");
      setDate(initial?.date ?? new Date().toISOString().slice(0, 10));
    }
  }, [open, initial]);

  const submit = () => {
    const amt = parseFloat(amount);
    if (!name.trim() || !isFinite(amt) || amt <= 0) return;
    const payload = {
      name: name.trim(),
      amount: amt,
      type,
      category: (type === "income" ? "Income" : category) as Transaction["category"],
      date,
    };
    if (initial) updateTransaction(initial.id, payload);
    else addTransaction(payload);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initial ? "Edit transaction" : "Add transaction"}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label>Type</Label>
            <div className="flex gap-2">
              {(["expense", "income"] as TxType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={`flex-1 rounded-md px-3 py-2 text-sm border transition ${type === t ? "bg-primary text-primary-foreground border-primary" : "bg-secondary border-border"}`}
                >
                  {t === "expense" ? "Expense" : "Income"}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="tx-name">Name</Label>
            <Input id="tx-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Groceries" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label htmlFor="tx-amount">Amount</Label>
              <Input id="tx-amount" type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tx-date">Date</Label>
              <Input id="tx-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>
          {type === "expense" && (
            <div className="grid gap-2">
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CATEGORIES.filter((c) => c !== "Income").map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={submit}>{initial ? "Save" : "Add"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionFormDialog;
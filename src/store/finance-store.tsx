import { createContext, ReactNode, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { AppNotification, Budget, DateRange, RangePreset, Transaction } from "@/lib/finance-types";
import { MOCK_BUDGETS, MOCK_NOTIFICATIONS, MOCK_TRANSACTIONS } from "@/lib/mock-data";

interface FinanceState {
  transactions: Transaction[];
  budgets: Budget[];
  notifications: AppNotification[];
  range: DateRange;
  setRange: (r: DateRange) => void;
  setPreset: (p: RangePreset) => void;
  addTransaction: (t: Omit<Transaction, "id">) => void;
  updateTransaction: (id: string, t: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  markNotificationRead: (id: string, read?: boolean) => void;
  markAllRead: () => void;
}

const FinanceCtx = createContext<FinanceState | null>(null);

const LS = {
  tx: "fintrack:transactions",
  budgets: "fintrack:budgets",
  notifs: "fintrack:notifications",
  range: "fintrack:range",
  lastPath: "fintrack:lastPath",
};

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function monthRange(monthOffset: number): DateRange {
  const now = new Date();
  const from = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const to = new Date(now.getFullYear(), now.getMonth() + monthOffset + 1, 0);
  const presetMap: Record<number, RangePreset> = { 0: "this-month", [-1]: "last-month", [-2]: "two-months-ago" };
  return {
    from: from.toISOString().slice(0, 10),
    to: to.toISOString().slice(0, 10),
    preset: presetMap[monthOffset] ?? "custom",
  };
}

export function rangeFromPreset(p: RangePreset): DateRange {
  if (p === "this-month") return monthRange(0);
  if (p === "last-month") return monthRange(-1);
  if (p === "two-months-ago") return monthRange(-2);
  return monthRange(0);
}

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>(() => load(LS.tx, MOCK_TRANSACTIONS));
  const [budgets, setBudgets] = useState<Budget[]>(() => load(LS.budgets, MOCK_BUDGETS));
  const [notifications, setNotifications] = useState<AppNotification[]>(() => load(LS.notifs, MOCK_NOTIFICATIONS));
  const [range, setRangeState] = useState<DateRange>(() => load(LS.range, monthRange(0)));

  useEffect(() => { localStorage.setItem(LS.tx, JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem(LS.budgets, JSON.stringify(budgets)); }, [budgets]);
  useEffect(() => { localStorage.setItem(LS.notifs, JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem(LS.range, JSON.stringify(range)); }, [range]);

  const setRange = useCallback((r: DateRange) => setRangeState(r), []);
  const setPreset = useCallback((p: RangePreset) => setRangeState(rangeFromPreset(p)), []);

  const addTransaction = useCallback((t: Omit<Transaction, "id">) => {
    setTransactions((prev) => [{ ...t, id: `tx-${Date.now()}` }, ...prev]);
  }, []);
  const updateTransaction = useCallback((id: string, t: Omit<Transaction, "id">) => {
    setTransactions((prev) => prev.map((x) => (x.id === id ? { ...t, id } : x)));
  }, []);
  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((x) => x.id !== id));
  }, []);
  const markNotificationRead = useCallback((id: string, read = true) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read } : n)));
  }, []);
  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const value = useMemo(
    () => ({ transactions, budgets, notifications, range, setRange, setPreset, addTransaction, updateTransaction, deleteTransaction, markNotificationRead, markAllRead }),
    [transactions, budgets, notifications, range, setRange, setPreset, addTransaction, updateTransaction, deleteTransaction, markNotificationRead, markAllRead],
  );

  return <FinanceCtx.Provider value={value}>{children}</FinanceCtx.Provider>;
}

export function useFinance() {
  const ctx = useContext(FinanceCtx);
  if (!ctx) throw new Error("useFinance must be used inside FinanceProvider");
  return ctx;
}

// Selectors
export function inRange(dateISO: string, r: DateRange) {
  return dateISO >= r.from && dateISO <= r.to;
}

export function fmtMoney(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}
import { createContext, ReactNode, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { AppNotification, AppSettings, Budget, CategoryItem, DateRange, Goal, RangePreset, Transaction, UserProfile, CURRENCIES } from "@/lib/finance-types";
import { MOCK_BUDGETS, MOCK_CATEGORIES, MOCK_GOALS, MOCK_NOTIFICATIONS, MOCK_PROFILE, MOCK_SETTINGS, MOCK_TRANSACTIONS } from "@/lib/mock-data";
import { api, apiEnabled } from "@/lib/api";

interface FinanceState {
  transactions: Transaction[];
  budgets: Budget[];
  notifications: AppNotification[];
  range: DateRange;
  profile: UserProfile;
  settings: AppSettings;
  categories: CategoryItem[];
  goals: Goal[];
  setRange: (r: DateRange) => void;
  setPreset: (p: RangePreset) => void;
  addTransaction: (t: Omit<Transaction, "id">) => void;
  updateTransaction: (id: string, t: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  markNotificationRead: (id: string, read?: boolean) => void;
  markAllRead: () => void;
  updateProfile: (p: Partial<UserProfile>) => void;
  updateSettings: (s: Partial<AppSettings>) => void;
  resetMonth: () => void;
  addCategory: (c: Omit<CategoryItem, "id">) => void;
  updateCategory: (id: string, c: Partial<CategoryItem>) => void;
  deleteCategory: (id: string) => void;
  addGoal: (g: Omit<Goal, "id">) => void;
  updateGoal: (id: string, g: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
}

const FinanceCtx = createContext<FinanceState | null>(null);

const LS = {
  tx: "fintrack:transactions",
  budgets: "fintrack:budgets",
  notifs: "fintrack:notifications",
  range: "fintrack:range",
  lastPath: "fintrack:lastPath",
  profile: "fintrack:profile",
  settings: "fintrack:settings",
  categories: "fintrack:categories",
  goals: "fintrack:goals",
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
  const [profile, setProfile] = useState<UserProfile>(() => load(LS.profile, MOCK_PROFILE));
  const [settings, setSettings] = useState<AppSettings>(() => load(LS.settings, MOCK_SETTINGS));
  const [categories, setCategories] = useState<CategoryItem[]>(() => load(LS.categories, MOCK_CATEGORIES));
  const [goals, setGoals] = useState<Goal[]>(() => load(LS.goals, MOCK_GOALS));

  useEffect(() => { localStorage.setItem(LS.tx, JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem(LS.budgets, JSON.stringify(budgets)); }, [budgets]);
  useEffect(() => { localStorage.setItem(LS.notifs, JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem(LS.range, JSON.stringify(range)); }, [range]);
  useEffect(() => { localStorage.setItem(LS.profile, JSON.stringify(profile)); }, [profile]);
  useEffect(() => { localStorage.setItem(LS.settings, JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem(LS.categories, JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem(LS.goals, JSON.stringify(goals)); }, [goals]);

  // Hydrate from backend when VITE_API_URL is set and a token exists.
  useEffect(() => {
    if (!apiEnabled) return;
    if (!localStorage.getItem("fintrack:token")) return;
    (async () => {
      try {
        const [tx, bs, ns, me] = await Promise.all([
          api.listTx().catch(() => null),
          api.listBudgets().catch(() => null),
          api.listNotifs().catch(() => null),
          api.me().catch(() => null),
        ]);
        if (tx) setTransactions(tx.map((t: any) => ({
          id: String(t.id), name: t.name, date: t.date, category: t.category, amount: t.amount, type: t.type,
        })));
        if (bs) setBudgets(bs.map((b: any) => ({ category: b.category, limit: b.limit })));
        if (ns) setNotifications(ns.map((n: any) => ({
          id: String(n.id), title: n.title, body: n.body, date: (n.createdAt || "").slice(0,10), read: !!n.read,
        })));
        if (me) setProfile((p) => ({ ...p, name: me.name || p.name, email: me.email || p.email, country: me.country || p.country, monthlyIncome: me.monthlyIncome ?? p.monthlyIncome }));
      } catch (e) { console.warn("API hydrate failed", e); }
    })();
  }, []);

  // Apply theme class
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [settings.theme]);

  const setRange = useCallback((r: DateRange) => setRangeState(r), []);
  const setPreset = useCallback((p: RangePreset) => setRangeState(rangeFromPreset(p)), []);

  const addTransaction = useCallback((t: Omit<Transaction, "id">) => {
    const tempId = `tx-${Date.now()}`;
    setTransactions((prev) => [{ ...t, id: tempId }, ...prev]);
    if (apiEnabled && localStorage.getItem("fintrack:token")) {
      api.createTx(t).then((saved: any) => {
        setTransactions((prev) => prev.map((x) => x.id === tempId ? { ...t, id: String(saved.id) } : x));
      }).catch((e) => console.warn("createTx failed", e));
    }
  }, []);
  const updateTransaction = useCallback((id: string, t: Omit<Transaction, "id">) => {
    setTransactions((prev) => prev.map((x) => (x.id === id ? { ...t, id } : x)));
    if (apiEnabled && localStorage.getItem("fintrack:token")) {
      api.updateTx(id, t).catch((e) => console.warn("updateTx failed", e));
    }
  }, []);
  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((x) => x.id !== id));
    if (apiEnabled && localStorage.getItem("fintrack:token")) {
      api.deleteTx(id).catch((e) => console.warn("deleteTx failed", e));
    }
  }, []);
  const markNotificationRead = useCallback((id: string, read = true) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read } : n)));
  }, []);
  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const updateProfile = useCallback((p: Partial<UserProfile>) => setProfile((prev) => ({ ...prev, ...p })), []);
  const updateSettings = useCallback((s: Partial<AppSettings>) => setSettings((prev) => ({ ...prev, ...s })), []);

  const resetMonth = useCallback(() => {
    const r = monthRange(0);
    setTransactions((prev) => prev.filter((t) => !(t.date >= r.from && t.date <= r.to)));
  }, []);

  const addCategory = useCallback((c: Omit<CategoryItem, "id">) => {
    setCategories((prev) => [...prev, { ...c, id: `cat-${Date.now()}` }]);
  }, []);
  const updateCategory = useCallback((id: string, c: Partial<CategoryItem>) => {
    setCategories((prev) => prev.map((x) => (x.id === id ? { ...x, ...c } : x)));
  }, []);
  const deleteCategory = useCallback((id: string) => {
    setCategories((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const addGoal = useCallback((g: Omit<Goal, "id">) => {
    setGoals((prev) => [...prev, { ...g, id: `goal-${Date.now()}` }]);
  }, []);
  const updateGoal = useCallback((id: string, g: Partial<Goal>) => {
    setGoals((prev) => prev.map((x) => (x.id === id ? { ...x, ...g } : x)));
  }, []);
  const deleteGoal = useCallback((id: string) => {
    setGoals((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      transactions, budgets, notifications, range, profile, settings, categories, goals,
      setRange, setPreset, addTransaction, updateTransaction, deleteTransaction,
      markNotificationRead, markAllRead, updateProfile, updateSettings, resetMonth,
      addCategory, updateCategory, deleteCategory, addGoal, updateGoal, deleteGoal,
    }),
    [transactions, budgets, notifications, range, profile, settings, categories, goals,
     setRange, setPreset, addTransaction, updateTransaction, deleteTransaction,
     markNotificationRead, markAllRead, updateProfile, updateSettings, resetMonth,
     addCategory, updateCategory, deleteCategory, addGoal, updateGoal, deleteGoal],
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

export function fmtMoney(n: number, currency: string = "USD") {
  try {
    return n.toLocaleString("en-US", { style: "currency", currency, maximumFractionDigits: 2 });
  } catch {
    return `${n.toFixed(2)} ${currency}`;
  }
}

export function useCurrency() {
  const { settings } = useFinance();
  return {
    currency: settings.currency,
    fmt: (n: number) => fmtMoney(n, settings.currency),
    symbol: CURRENCIES.find((c) => c.code === settings.currency)?.symbol ?? "$",
  };
}
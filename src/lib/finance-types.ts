export type TxType = "income" | "expense";
export type Category =
  | "Income"
  | "Housing"
  | "Food & Dining"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Others";

export interface Transaction {
  id: string;
  name: string;
  date: string; // ISO yyyy-mm-dd
  category: Category;
  amount: number; // positive number; sign derived from type
  type: TxType;
}

export interface Budget {
  category: Exclude<Category, "Income">;
  limit: number;
}

export interface AppNotification {
  id: string;
  title: string;
  body?: string;
  date: string; // ISO
  read: boolean;
}

export type RangePreset = "this-month" | "last-month" | "two-months-ago" | "custom";

export interface DateRange {
  from: string; // ISO date
  to: string;   // ISO date
  preset: RangePreset;
}

export const CATEGORIES: Category[] = [
  "Income",
  "Housing",
  "Food & Dining",
  "Transport",
  "Shopping",
  "Entertainment",
  "Others",
];

export const EXPENSE_CATEGORIES = CATEGORIES.filter((c) => c !== "Income") as Budget["category"][];

export interface UserProfile {
  name: string;
  email: string;
  country: string;
  monthlyIncome: number;
}

export type ThemeMode = "light" | "dark";
export type Language = "en" | "es" | "fr" | "de" | "hu";

export interface AppSettings {
  currency: string; // e.g. USD, EUR, HUF
  theme: ThemeMode;
  language: Language;
  notificationsEnabled: boolean;
  budgetWarningPct: number; // 0-100
}

export interface CategoryItem {
  id: string;
  name: string;
  color: string; // hex or hsl string
  limit: number; // monthly limit, 0 = no limit
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  years: number;
  monthlyContribution: number;
  currentSaved: number;
  annualReturn: number; // percentage e.g. 7
}

export const CURRENCIES: { code: string; symbol: string; label: string }[] = [
  { code: "USD", symbol: "$", label: "US Dollar" },
  { code: "EUR", symbol: "€", label: "Euro" },
  { code: "GBP", symbol: "£", label: "British Pound" },
  { code: "HUF", symbol: "Ft", label: "Hungarian Forint" },
  { code: "JPY", symbol: "¥", label: "Japanese Yen" },
  { code: "CAD", symbol: "C$", label: "Canadian Dollar" },
];
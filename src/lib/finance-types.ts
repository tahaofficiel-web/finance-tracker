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
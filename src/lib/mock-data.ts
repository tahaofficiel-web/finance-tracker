import { Transaction, Budget, AppNotification, Category, UserProfile, AppSettings, CategoryItem, Goal } from "./finance-types";

const today = new Date();
const y = today.getFullYear();
const m = today.getMonth();

function iso(d: Date) { return d.toISOString().slice(0, 10); }
function dateIn(monthOffset: number, day: number) {
  return iso(new Date(y, m + monthOffset, day));
}

let idc = 0;
const tx = (name: string, monthOffset: number, day: number, category: Category, amount: number, type: "income" | "expense"): Transaction => ({
  id: `tx-${++idc}`,
  name,
  date: dateIn(monthOffset, day),
  category,
  amount,
  type,
});

// 3 months of mock transactions: this month (0), last month (-1), two months ago (-2)
export const MOCK_TRANSACTIONS: Transaction[] = [
  // This month
  tx("Salary", 0, 1, "Income", 4500, "income"),
  tx("Freelance Project", 0, 12, "Income", 1250, "income"),
  tx("Dividends", 0, 20, "Income", 1000, "income"),
  tx("Rent", 0, 2, "Housing", 1393.88, "expense"),
  tx("Electricity", 0, 5, "Housing", 120.5, "expense"),
  tx("Starbucks", 0, 7, "Food & Dining", 5.75, "expense"),
  tx("Whole Foods", 0, 10, "Food & Dining", 184.2, "expense"),
  tx("Restaurant", 0, 15, "Food & Dining", 86.4, "expense"),
  tx("Uber", 0, 9, "Transport", 18.9, "expense"),
  tx("Gas", 0, 14, "Transport", 62.0, "expense"),
  tx("Train Pass", 0, 3, "Transport", 110.0, "expense"),
  tx("Amazon", 0, 11, "Shopping", 129.99, "expense"),
  tx("Nike", 0, 18, "Shopping", 89.0, "expense"),
  tx("Netflix", 0, 6, "Entertainment", 15.49, "expense"),
  tx("Concert", 0, 22, "Entertainment", 120.0, "expense"),
  tx("Pharmacy", 0, 8, "Others", 45.6, "expense"),

  // Last month
  tx("Salary", -1, 1, "Income", 4500, "income"),
  tx("Bonus", -1, 15, "Income", 800, "income"),
  tx("Rent", -1, 2, "Housing", 1393.88, "expense"),
  tx("Internet", -1, 4, "Housing", 70, "expense"),
  tx("Groceries", -1, 9, "Food & Dining", 240.55, "expense"),
  tx("Pizza", -1, 17, "Food & Dining", 32.4, "expense"),
  tx("Uber", -1, 12, "Transport", 24.5, "expense"),
  tx("Gas", -1, 20, "Transport", 58, "expense"),
  tx("IKEA", -1, 14, "Shopping", 215.3, "expense"),
  tx("Spotify", -1, 6, "Entertainment", 9.99, "expense"),
  tx("Cinema", -1, 21, "Entertainment", 28.0, "expense"),
  tx("Donation", -1, 19, "Others", 50, "expense"),

  // Two months ago
  tx("Salary", -2, 1, "Income", 4500, "income"),
  tx("Refund", -2, 10, "Income", 220, "income"),
  tx("Rent", -2, 2, "Housing", 1393.88, "expense"),
  tx("Water Bill", -2, 8, "Housing", 45, "expense"),
  tx("Restaurant", -2, 12, "Food & Dining", 78.5, "expense"),
  tx("Groceries", -2, 18, "Food & Dining", 198.7, "expense"),
  tx("Taxi", -2, 6, "Transport", 21.4, "expense"),
  tx("Gas", -2, 22, "Transport", 60, "expense"),
  tx("Apple Store", -2, 14, "Shopping", 349, "expense"),
  tx("Netflix", -2, 6, "Entertainment", 15.49, "expense"),
  tx("Theater", -2, 24, "Entertainment", 65, "expense"),
  tx("Books", -2, 16, "Others", 38, "expense"),
];

export const MOCK_BUDGETS: Budget[] = [
  { category: "Housing", limit: 2000 },
  { category: "Food & Dining", limit: 1000 },
  { category: "Transport", limit: 800 },
  { category: "Shopping", limit: 600 },
  { category: "Entertainment", limit: 400 },
  { category: "Others", limit: 300 },
];

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  { id: "n1", title: "Welcome to FinTrack 🎉", body: "Track your money like a pro.", date: dateIn(0, 1), read: false },
  { id: "n2", title: "Budget alert", body: "Your budget for Food & Dining is 80% used.", date: dateIn(0, 15), read: false },
  { id: "n3", title: "Salary received", body: "+$4,500.00 deposited to your account.", date: dateIn(0, 1), read: false },
];

export const MOCK_PROFILE: UserProfile = {
  name: "John Doe",
  email: "john.doe@email.com",
  country: "United States",
  monthlyIncome: 4500,
};

export const MOCK_SETTINGS: AppSettings = {
  currency: "USD",
  theme: "light",
  language: "en",
  notificationsEnabled: true,
  budgetWarningPct: 80,
};

export const MOCK_CATEGORIES: CategoryItem[] = [
  { id: "c1", name: "Food", color: "#10b981", limit: 600 },
  { id: "c2", name: "Transport", color: "#f59e0b", limit: 300 },
  { id: "c3", name: "Rent", color: "#3b82f6", limit: 1500 },
  { id: "c4", name: "Entertainment", color: "#ec4899", limit: 200 },
  { id: "c5", name: "Education", color: "#8b5cf6", limit: 150 },
  { id: "c6", name: "Savings", color: "#06b6d4", limit: 500 },
  { id: "c7", name: "Other", color: "#94a3b8", limit: 200 },
];

export const MOCK_GOALS: Goal[] = [
  { id: "g1", name: "Emergency Fund", targetAmount: 10000, years: 2, monthlyContribution: 350, currentSaved: 2400, annualReturn: 5 },
  { id: "g2", name: "Dream House", targetAmount: 100000, years: 10, monthlyContribution: 600, currentSaved: 8000, annualReturn: 7 },
];
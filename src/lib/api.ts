// Lightweight API client. Uses VITE_API_URL when set; otherwise frontend works
// fully offline with localStorage (handy in the Lovable preview).
const BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") || "";

export const apiEnabled = !!BASE;

function token() {
  return localStorage.getItem("fintrack:token") || "";
}
export function setToken(t: string) { localStorage.setItem("fintrack:token", t); }
export function clearToken() { localStorage.removeItem("fintrack:token"); }

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!BASE) throw new Error("API disabled (no VITE_API_URL)");
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token() ? { Authorization: `Bearer ${token()}` } : {}),
      ...(init.headers || {}),
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return res.status === 204 ? (undefined as T) : (res.json() as Promise<T>);
}

export const api = {
  // auth
  login: (email: string, password: string) =>
    request<{ token: string; user: any }>("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  register: (email: string, password: string, name: string) =>
    request<{ token: string; user: any }>("/api/auth/register", { method: "POST", body: JSON.stringify({ email, password, name }) }),
  me: () => request<any>("/api/users/me"),
  updateMe: (p: any) => request<any>("/api/users/me", { method: "PUT", body: JSON.stringify(p) }),

  // transactions
  listTx: (from?: string, to?: string) =>
    request<any[]>(`/api/transactions${from && to ? `?from=${from}&to=${to}` : ""}`),
  createTx: (t: any) => request<any>("/api/transactions", { method: "POST", body: JSON.stringify(t) }),
  updateTx: (id: string | number, t: any) => request<any>(`/api/transactions/${id}`, { method: "PUT", body: JSON.stringify(t) }),
  deleteTx: (id: string | number) => request<void>(`/api/transactions/${id}`, { method: "DELETE" }),

  // budgets
  listBudgets: () => request<any[]>("/api/budgets"),
  createBudget: (b: any) => request<any>("/api/budgets", { method: "POST", body: JSON.stringify(b) }),
  updateBudget: (id: string | number, b: any) => request<any>(`/api/budgets/${id}`, { method: "PUT", body: JSON.stringify(b) }),
  deleteBudget: (id: string | number) => request<void>(`/api/budgets/${id}`, { method: "DELETE" }),

  // notifications
  listNotifs: () => request<any[]>("/api/notifications"),
  markNotif: (id: string | number, read: boolean) =>
    request<any>(`/api/notifications/${id}`, { method: "PATCH", body: JSON.stringify({ read }) }),
  readAll: () => request<void>("/api/notifications/read-all", { method: "POST" }),

  // dashboard / reports
  stats: (from: string, to: string) => request<any>(`/api/dashboard/stats?from=${from}&to=${to}`),
  byCategory: (from: string, to: string) => request<Record<string, number>>(`/api/reports/by-category?from=${from}&to=${to}`),
};
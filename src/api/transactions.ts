import {
  mockReplayData,
  mockTransactions,
  type ReplayData,
  type Transaction,
} from "@/data/mockTransactions";

/** Change this single value to point the UI at the real Flask backend. */
export const API_BASE = "http://localhost:5000";

const TIMEOUT_MS = 2500;

async function request<T>(path: string): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${API_BASE}${path}`, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

/** GET {API_BASE}/api/transactions — falls back to mock data. */
export async function fetchTransactions(): Promise<Transaction[]> {
  try {
    const data = await request<Transaction[]>("/api/transactions");
    if (Array.isArray(data) && data.length) return data;
    return mockTransactions;
  } catch {
    return mockTransactions;
  }
}

/** GET {API_BASE}/api/transactions/:id/replay — falls back to mock data. */
export async function fetchReplay(id: string): Promise<ReplayData | null> {
  try {
    const data = await request<ReplayData>(`/api/transactions/${id}/replay`);
    if (data && data.id) return data;
    return mockReplayData[id] ?? null;
  } catch {
    return mockReplayData[id] ?? null;
  }
}

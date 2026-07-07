export type Currency = "TON" | "RUB" | "USD" | "EUR" | "USDT" | "Stars" | string;

export interface BalanceEntry {
  currency: Currency;
  amount: number;
}

const balances = new Map<number, Map<string, number>>();

export function getBalances(userId: number): BalanceEntry[] {
  const userMap = balances.get(userId);
  if (!userMap) return [];
  return Array.from(userMap.entries())
    .filter(([, amount]) => amount > 0)
    .map(([currency, amount]) => ({ currency, amount }));
}

export function getBalance(userId: number, currency: string): number {
  return balances.get(userId)?.get(currency.toUpperCase()) ?? 0;
}

export function creditBalance(userId: number, currency: string, amount: number): number {
  const key = currency.toUpperCase();
  if (!balances.has(userId)) balances.set(userId, new Map());
  const userMap = balances.get(userId)!;
  const current = userMap.get(key) ?? 0;
  const next = +(current + amount).toFixed(8);
  if (next < 0) throw new Error(`Insufficient balance: ${current} ${key}`);
  userMap.set(key, next);
  return next;
}

export function formatBalances(entries: BalanceEntry[]): string {
  if (entries.length === 0) return "💲 0.00 (Пусто)";
  return entries.map((e) => `💲 ${e.amount} ${e.currency}`).join("\n");
}

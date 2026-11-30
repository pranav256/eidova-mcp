import type { JsonStore } from './store.js';

export type UsageMeta = { clientName?: string; clientVersion?: string; durationMs?: number; isError?: boolean };
type Counts = { calls: number; errors: number; durationMs: number };
type UsageDay = { date: string; total: number; errors: number; durationMs: number; tools: Record<string, Counts>; clients: Record<string, number> };
type UsageState = { version: 1; days: UsageDay[] };
const retentionDays = 30;
const safeName = (value: unknown) => typeof value === 'string' && /^[A-Za-z0-9][A-Za-z0-9 ._@-]{0,63}$/.test(value) ? value : 'unknown';

export function createUsageTracker(store: JsonStore) {
  let writes = Promise.resolve();
  const record = (tool: string, _params: unknown, meta: UsageMeta = {}) => {
    const date = new Date().toISOString().slice(0, 10);
    const durationMs = Number.isFinite(meta.durationMs) ? Math.min(3_600_000, Math.max(0, Math.round(meta.durationMs!))) : 0;
    const client = `${safeName(meta.clientName)}@${safeName(meta.clientVersion)}`.slice(0, 130);
    writes = writes.then(async () => { await store.update<UsageState>('usage/aggregate', current => {
      const state = current?.version === 1 && Array.isArray(current.days) ? current : { version: 1 as const, days: [] };
      const days = state.days.filter(entry => Number.isFinite(Date.parse(entry.date)) && (Date.parse(date) - Date.parse(entry.date)) / 86_400_000 < retentionDays);
      let today = days.find(entry => entry.date === date);
      if (!today) {
        today = { date, total: 0, errors: 0, durationMs: 0, tools: {}, clients: {} };
        days.unshift(today);
      }
      const name = /^[a-z0-9][a-z0-9-]{0,79}$/.test(tool) ? tool : 'unknown';
      const stats = today.tools[name] ?? { calls: 0, errors: 0, durationMs: 0 };
      stats.calls += 1;
      stats.errors += meta.isError ? 1 : 0;
      stats.durationMs += durationMs;
      today.tools[name] = stats;
      today.total += 1;
      today.errors += meta.isError ? 1 : 0;
      today.durationMs += durationMs;
      if (!(client in today.clients) && Object.keys(today.clients).length >= 12) today.clients.other = (today.clients.other ?? 0) + 1;
      else today.clients[client] = (today.clients[client] ?? 0) + 1;
      return { version: 1, days: days.slice(0, retentionDays) };
    }); }).catch(() => undefined);
  };
  const read = async () => { await writes; return (await store.get<UsageState>('usage/aggregate'))?.days ?? []; };
  return { record, read };
}

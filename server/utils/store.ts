/** JSON store for leads/audits/newsletter (Nitro server util, auto-imported in /server). */
import { promises as fs } from "node:fs";
import path from "node:path";
let q: Promise<unknown> = Promise.resolve();
export function saveRecord(bucket: string, rec: Record<string, unknown>) {
  const file = path.resolve(useRuntimeConfig().dataFile as string);
  const run = q.then(async () => {
    let db: Record<string, unknown[]> = {};
    try { db = JSON.parse(await fs.readFile(file, "utf8")); } catch {}
    (db[bucket] ||= []).push({ ...rec, at: new Date().toISOString() });
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(db, null, 2));
  });
  q = run.catch(() => {});
  return run;
}
export const isEmail = (v: unknown): v is string => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const txt = (v: unknown, a = 1, b = 500) => (typeof v === "string" && v.trim().length >= a && v.trim().length <= b ? v.trim() : null);

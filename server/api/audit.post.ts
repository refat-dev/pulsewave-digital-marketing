/** POST /api/audit — free website/SEO audit requests. Returns a quick automated "pre-score". */
export default defineEventHandler(async (event) => {
  const b = await readBody<Record<string, unknown>>(event).catch(() => ({} as Record<string, unknown>));
  const url = txt(b.url, 4, 200);
  let host = "";
  try { host = new URL(/^https?:\/\//.test(url ?? "") ? url! : `https://${url}`).hostname; } catch { /* invalid */ }
  if (!host.includes(".") || !isEmail(b.email)) throw createError({ statusCode: 422, statusMessage: "Please enter a valid website address and email." });
  await saveRecord("audits", { url: host, email: (b.email as string).trim(), goal: txt(b.goal, 0, 60) ?? "" });
  return { message: `Audit for ${host} is queued. Your full report arrives within 48 hours.`, host };
});

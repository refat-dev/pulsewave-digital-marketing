/** POST /api/lead — contact / proposal requests. */
export default defineEventHandler(async (event) => {
  const b = await readBody<Record<string, unknown>>(event).catch(() => ({} as Record<string, unknown>));
  if (b?.website) return { message: "Thanks!" };
  const name = txt(b.name, 2, 80), message = txt(b.message, 10, 3000), company = txt(b.company, 0, 120) ?? "";
  const budget = ["< $5k/mo", "$5–15k/mo", "$15–50k/mo", "$50k+/mo"].includes(b.budget as string) ? b.budget : null;
  if (!name || !isEmail(b.email) || !message || !budget) throw createError({ statusCode: 422, statusMessage: "Please add your name, a valid email, a monthly budget and a short message." });
  await saveRecord("leads", { name, email: (b.email as string).trim(), company, budget, message, service: txt(b.service, 0, 60) ?? "" });
  return { message: `Thanks ${name.split(" ")[0]}! A strategist will send a tailored proposal within 24 hours.` };
});

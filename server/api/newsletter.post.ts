export default defineEventHandler(async (event) => {
  const { email } = await readBody<{ email?: string }>(event).catch(() => ({} as { email?: string }));
  if (!isEmail(email)) throw createError({ statusCode: 422, statusMessage: "Please enter a valid email." });
  await saveRecord("newsletter", { email: email.trim().toLowerCase() });
  return { message: "You're in — one growth insight every Tuesday." };
});

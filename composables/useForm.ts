/** Shared form submit state for all Pulsewave forms (loading / ok / error + message). */
export function useForm(endpoint: string) {
  const state = ref<"idle" | "loading" | "ok" | "err">("idle");
  const msg = ref("");
  async function submit(e: Event, extra: Record<string, unknown> = {}) {
    const form = e.target as HTMLFormElement;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    state.value = "loading";
    try {
      const res = await $fetch<{ message: string }>(endpoint, { method: "POST", body: { ...Object.fromEntries(new FormData(form)), ...extra } });
      msg.value = res.message; state.value = "ok"; form.reset();
    } catch (err: any) { msg.value = err?.data?.statusMessage || err?.statusMessage || "Something went wrong — please try again."; state.value = "err"; }
  }
  return { state, msg, submit };
}

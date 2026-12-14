/** Server-side no-op versions of the motion directives so SSR renders cleanly. */
export default defineNuxtPlugin((nuxt) => {
  for (const d of ["reveal", "split", "count", "magnetic"]) nuxt.vueApp.directive(d, { getSSRProps: () => ({}) });
});

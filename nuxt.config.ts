// Nuxt config: SSR for SEO, global CSS, fonts, head defaults.
export default defineNuxtConfig({
  compatibilityDate: "2024-10-01",
  devtools: { enabled: false },
  css: ["@fontsource/inter/400.css", "@fontsource/inter/500.css", "@fontsource/inter/700.css", "@fontsource/instrument-serif/400-italic.css", "~/assets/main.css"],
  app: {
    pageTransition: { name: "page", mode: "out-in" },
    head: {
      htmlAttrs: { lang: "en" },
      titleTemplate: "%s · Pulsewave",
      meta: [{ name: "viewport", content: "width=device-width, initial-scale=1" }, { name: "theme-color", content: "#070B1F" },
        { name: "description", content: "Pulsewave is a performance marketing agency: SEO, paid media, social, branding and CRO that turn attention into revenue." }],
      link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
    },
  },
  runtimeConfig: { dataFile: "./data/store.json" },
  // Payload is inlined in the HTML (also avoids an unstorage "/" key bug during `nuxt generate`).
  experimental: { payloadExtraction: false },
});

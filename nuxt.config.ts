// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  ssr: true,
  plugins: ['~/plugins/ui-lib'],
  typescript: {
    strict: true,
  },
})

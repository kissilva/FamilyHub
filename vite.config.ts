import path from "node:path";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon.svg"],
      manifest: {
        id: "/",
        name: "Núcleo Familiar — OS de Crianza y Bienestar",
        short_name: "Núcleo Familiar",
        description:
          "Sistema integral de crianza consciente, rutinas flexibles, salud pediátrica y bienestar animal para Andrés y Viviana.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#FAF8F5",
        theme_color: "#3E6B5C",
        orientation: "portrait-primary",
        lang: "es-CO",
        categories: ["lifestyle", "health", "education"],
        icons: [
          {
            src: "/icon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable",
          },
        ],
        shortcuts: [
          {
            name: "¿Qué hago ahora?",
            short_name: "Asesor IA",
            url: "/asesor",
            description: "Orientación en 5 bloques con contexto familiar",
          },
          {
            name: "Rutina de hoy",
            short_name: "Rutinas",
            url: "/rutinas",
            description: "Afirmación del día y hábitos flexibles sin culpa",
          },
          {
            name: "Bienestar Animal",
            short_name: "Mascotas",
            url: "/mascotas",
            description: "Historial clínico y cuidados de Mara, Arya y Micaela",
          },
          {
            name: "Acuerdos y Cuidadores",
            short_name: "Manual",
            url: "/manual",
            description: "Reglas familiares y guía compartible sin conexión",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,jpg,svg,woff2}"],
        navigateFallback: "/index.html",
        navigateFallbackDenylist: [/^\/api\//],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/hgzsqufpxoreazwwppjq\.supabase\.co\/rest\/v1\/.*/i,
            handler: "NetworkFirst",
            options: {
              cacheName: "supabase-rest-cache",
              expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 7 },
              networkTimeoutSeconds: 4,
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.ts",
  },
});

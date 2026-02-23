import { defineConfig } from 'vitest/config'
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/splash.sh/",
  plugins: [tailwindcss(), vue()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
});

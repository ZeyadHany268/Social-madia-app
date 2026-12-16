import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import flowbiteReact from "flowbite-react/plugin/vite";
import { resolve } from "node:path";

// The preview build of the whole app: same source, a mock backend, relative
// asset paths so it can be served from any folder.
export default defineConfig({
  base: "./",
  plugins: [tailwindcss(), react(), flowbiteReact()],
  build: {
    outDir: "preview-app-dist",
    rollupOptions: { input: resolve(__dirname, "preview-app.html") },
  },
});

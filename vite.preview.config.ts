import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import flowbiteReact from "flowbite-react/plugin/vite";
import { resolve } from "node:path";

// Builds the contact page alone, with relative asset paths, into preview-dist/.
// Served as plain static files so it can live on any file host.
export default defineConfig({
  base: "./",
  plugins: [tailwindcss(), react(), flowbiteReact()],
  build: {
    outDir: "preview-dist",
    emptyOutDir: true,
    rollupOptions: {
      input: { preview: resolve(process.cwd(), "preview.html") },
    },
  },
});

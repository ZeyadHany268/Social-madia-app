import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import flowbiteReact from "flowbite-react/plugin/vite";

// The app runs from the domain root on Vercel, Netlify or a custom domain, and
// from /Social-madia-app/ on GitHub Pages. One setting decides both the asset
// paths and the router basename (read in src/App.tsx from import.meta.env.BASE_URL).
//   GitHub Pages:  VITE_BASE=/Social-madia-app/ npm run build
//   anywhere else: npm run build
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [tailwindcss(), react(), flowbiteReact()],
})

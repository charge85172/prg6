import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite' // 1. deze moet er bij zodat tailwind werkt enzo

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 2. plugins is een array dus je kan t gwn erbij zetten
  ],
})
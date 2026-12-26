import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // Ścieżki względne: aplikacja działa pod dowolnym adresem, także w podkatalogu GitHub Pages.
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      workbox: { globPatterns: ['**/*.{js,css,html,png,webmanifest}'] },
      manifest: {
        name: 'Debiuty szachowe',
        short_name: 'Debiuty',
        description: 'Nauka debiutów szachowych z wyjaśnieniem każdego ruchu',
        lang: 'pl',
        display: 'standalone',
        start_url: './',
        scope: './',
        background_color: '#111010',
        theme_color: '#111010',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})

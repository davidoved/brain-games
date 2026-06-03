import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: false,
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,mp3,webm}'],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: { cacheName: 'google-fonts-cache', expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 } }
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: { cacheName: 'gstatic-fonts-cache', expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 } }
          }
        ]
      },
      devOptions: { enabled: true }
    })
  ],
  base: './',
  css: { devSourcemap: true },
  build: {
    rollupOptions: {
      external: ['socket.io-client'],
      output: {
        manualChunks(id) {
          // Vendor libraries — cached separately
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-router') || id.includes('react-dom')) return 'vendor-react'
            if (id.includes('firebase') || id.includes('@firebase')) return 'vendor-firebase'
            if (id.includes('@supabase')) return 'vendor-supabase'
            if (id.includes('@paypal')) return 'vendor-paypal'
            if (id.includes('chart.js') || id.includes('recharts')) return 'vendor-charts'
            if (id.includes('framer-motion')) return 'vendor-motion'
            if (id.includes('lucide')) return 'vendor-icons'
            return 'vendor-other'
          }
          // Split brain components into smaller chunks by first letter
          if (id.includes('/components/Brain') && !id.includes('BrainCard') && !id.includes('BrainNetwork')) {
            const match = id.match(/Brain(\w)/)
            if (match) return 'brain-' + match[1].toLowerCase()
            return 'brain-misc'
          }
          // Split pages into separate chunks
          if (id.includes('/pages/Brain') && !id.includes('HomePage')) {
            return 'pages-brain'
          }
        }
      }
    }
  }
})

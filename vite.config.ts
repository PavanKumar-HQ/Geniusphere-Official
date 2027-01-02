import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        workbox: {
          skipWaiting: true,
          clientsClaim: true,
          cleanupOutdatedCaches: true,
        },
        includeAssets: ['favicon.ico', 'logo-192.png', 'logo-512.png', 'geniusphere-logo.jpg'],
        devOptions: {
          enabled: false
        },
        manifest: {
          name: 'Geniusphere Learning Platform',
          short_name: 'Geniusphere',
          description: 'Geniusphere Learning Platform - Future-ready skills.',
          start_url: '/?app=1',
          theme_color: '#2563EB',
          icons: [
            {
              src: 'logo-192.png',
              sizes: '192x192',
              type: 'image/png'
            },
            {
              src: 'logo-512.png',
              sizes: '512x512',
              type: 'image/png'
            }
          ]
        }
      })
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom'],
            'vendor-motion': ['framer-motion'],
            'vendor-charts': ['recharts'],
            'vendor-icons': ['lucide-react'],
            'vendor-player': ['react-player'],
          }
        }
      }
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
  };
});

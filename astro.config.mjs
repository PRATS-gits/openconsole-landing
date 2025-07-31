// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import compress from 'astro-compress';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/test'),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
    compress({
      CSS: true,
      HTML: true,
      Image: true,
      JavaScript: true,
      SVG: true,
      Logger: 1
    })
  ],

  // Site configuration for SEO and deployment
  site: process.env.PUBLIC_BASE_URL || 'https://prats-gits.github.io',
  base: process.env.NODE_ENV === 'production' ? '/openconsole-astro-site/' : '/',
  
  // Output configuration
  output: 'static',
  
  // Enhanced build optimizations
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
    assets: '_astro',
    concurrency: 1,
    client: './client'
  },

  // Image optimization configuration
  image: {
    domains: ['openconsole.dev'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.openconsole.dev'
      }
    ]
  },

  // Enhanced performance optimizations
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport'
  },

  // Advanced Vite configuration for maximum performance
  vite: {
    plugins: [tailwindcss()],
    build: {
      assetsInlineLimit: 1024,
      minify: 'esbuild',
      cssMinify: true,
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'ui-components': [
              '@radix-ui/react-slot', 
              '@radix-ui/react-avatar', 
              '@radix-ui/react-tooltip',
              '@radix-ui/react-dropdown-menu'
            ],
            'icons': ['lucide-react'],
            'simple-icons': ['simple-icons'],
            'utils': ['clsx', 'tailwind-merge'],
            'animations': ['framer-motion']
          },
          assetFileNames: 'assets/[name].[hash][extname]',
          chunkFileNames: 'assets/[name].[hash].js',
          entryFileNames: 'assets/[name].[hash].js'
        }
      },
      chunkSizeWarningLimit: 600
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'lucide-react', 'clsx'],
      exclude: ['simple-icons']
    },
    ssr: {
      noExternal: ['@radix-ui/*']
    },
    // Enhanced performance settings
    esbuild: {
      target: 'es2020',
      platform: 'browser',
      format: 'esm'
    },
    css: {
      devSourcemap: false
    }
  },

  // Security and performance headers
  server: {
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    }
  }
});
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
    })
  ],

  // Site configuration for SEO and deployment
  site: process.env.PUBLIC_BASE_URL || 'https://prats-gits.github.io',
  base: process.env.NODE_ENV === 'production' ? '/openconsole-astro-site/' : '/',
  
  // Output configuration
  output: 'static',
  
  // Build optimizations
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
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

  // Performance optimizations
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport'
  },

  // Vite configuration for enhanced performance
  vite: {
    plugins: [tailwindcss()],
    build: {
      assetsInlineLimit: 1024,
      minify: 'esbuild',
      cssMinify: true,
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom'],
            ui: ['@radix-ui/react-slot', '@radix-ui/react-avatar', '@radix-ui/react-tooltip']
          }
        }
      }
    },
    ssr: {
      noExternal: ['@radix-ui/*']
    }
  }
});
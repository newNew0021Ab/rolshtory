
import { defineConfig } from 'vite';
import compression from 'vite-plugin-compression';

export default defineConfig({
  plugins: [
    // Gzip compression for better performance
    compression({
      algorithm: 'gzip',
      ext: '.gz',
      threshold: 1024,
      deleteOriginFile: false
    })
  ],
  server: {
    host: '0.0.0.0',
    port: 5173,
    hmr: true,
    headers: {
      // Add expires headers for caching
      'Cache-Control': 'public, max-age=31536000',
      'Expires': new Date(Date.now() + 31536000000).toUTCString()
    }
  },
  build: {
    minify: 'terser',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: []
        }
      }
    },
    // Ensure proper asset handling to avoid redirects
    assetsDir: 'assets',
    copyPublicDir: true
  },
  // Prevent unnecessary redirects
  base: './'
});

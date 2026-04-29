import { defineConfig } from 'vite';

export default defineConfig({
  // 开发服务器配置
  server: {
    port: 3000,
    open: true,
    host: true
  },

  // 构建配置
  build: {
    outDir: 'dist',
    sourcemap: true,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          // 代码分割配置（如有需要）
        }
      }
    }
  },

  // 路径别名
  resolve: {
    alias: {
      '@': '/src',
      '@core': '/src/core',
      '@renderer': '/src/renderer',
      '@input': '/src/input',
      '@types': '/src/types'
    }
  },

  // 测试配置
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.d.ts', 'src/main.ts']
    }
  }
});

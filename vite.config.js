import { defineConfig } from 'vite';

export default defineConfig({
  // 根目录
  root: 'src',
  
  // 构建配置
  build: {
    // 输出目录
    outDir: '../dist',
    // 代码压缩
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // 移除 console
        drop_debugger: true // 移除 debugger
      }
    },
    // 资源文件处理
    assetsInlineLimit: 4096, // 小于 4kb 的资源内联
    // 分块配置
    rollupOptions: {
      output: {
        // 文件命名
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]'
      }
    }
  },
  
  // 开发服务器配置
  server: {
    port: 3000,
    open: true // 自动打开浏览器
  },
});

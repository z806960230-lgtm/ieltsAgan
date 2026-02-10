
import { defineConfig } from 'vite';

export default defineConfig({
  // Vercel 部署建议使用 /
  base: '/',
  define: {
    // 这一行非常重要：它会在编译时把代码里的 process.env.API_KEY 替换成你在 Vercel 设置的值
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY || ''),
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});

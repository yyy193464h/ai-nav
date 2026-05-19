// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { createIndex } from 'pagefind'; // 导入 pagefind

export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  // 这行是新增的：构建结束后自动生成搜索索引
  integrations: [
    {
    name: 'pagefind-index',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        await createIndex({ sourcePath: 'dist' });
        }
      }
    }
  ]
});
// @ts-check
// Дизайн-система «Литература: от и до» — отдельный сервер, только для разработки.
// Запуск: npm run ds → http://localhost:4322
// Компоненты берутся напрямую из ../src/components — это те же самые файлы, что на сайте,
// поэтому страница дизайн-системы никогда не расходится с продуктом.
// В сборку сайта эта папка не попадает (сайт собирается из корня проекта).
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  publicDir: fileURLToPath(new URL('../public', import.meta.url)), // те же фото, что на сайте
  server: { port: 4322 },
  vite: {
    server: { fs: { allow: [fileURLToPath(new URL('..', import.meta.url))] } },
  },
});

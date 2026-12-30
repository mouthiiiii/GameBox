import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path';
// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  return {
    root: './src_stairdown',
    plugins: [vue()],
    server: {
      port: 1303
    },
    build: {
      outDir: path.resolve(__dirname, `dist/${mode}`), // 輸出到 dist/<mode>
      emptyOutDir: true,
    },
  };
});

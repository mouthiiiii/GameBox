import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path';
// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // 預設 root 資料夾是 src
  let rootDir = './src';

  // 根據 mode 切換 root 資料夾
  if (mode === 'stairdown') {
    rootDir = './src_stairdown';
  }

  return {
    root: rootDir,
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

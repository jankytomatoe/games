import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const crossOriginPlugin = () => {
  return {
    name: 'crossorigin-anonymous',
    enforce: 'post' as const,
    transformIndexHtml(html: string) {
      return html
        .replace(/<script /g, '<script crossorigin="anonymous" ')
        .replace(/<link /g, '<link crossorigin="anonymous" ')
        .replace(/<img /g, '<img crossorigin="anonymous" ')
        .replace(/<style /g, '<style crossorigin="anonymous" ')
        .replace(/<script crossorigin /g, '<script ')
        .replace(/crossorigin="anonymous" crossorigin="anonymous"/g, 'crossorigin="anonymous"');
    }
  };
};

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    root: 'src',
    build: {
      outDir: '../dist',
      emptyOutDir: true,
    },
    plugins: [react(), tailwindcss(), viteSingleFile()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});

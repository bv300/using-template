import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  root: resolve(import.meta.dirname, "template-eight"),
  base: "/tem-eight/",
  publicDir: resolve(import.meta.dirname, "public/tem-eight"),
  server: {
    fs: { allow: [resolve(import.meta.dirname)] },
  },
  build: {
    outDir: resolve(import.meta.dirname, "template-eight/dist"),
    emptyOutDir: true,
  },
});

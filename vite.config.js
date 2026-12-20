import { copyFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function ghPages404Fallback() {
  return {
    name: "gh-pages-404-fallback",
    closeBundle() {
      const indexHtml = path.resolve(__dirname, "dist/index.html");
      const notFoundHtml = path.resolve(__dirname, "dist/404.html");
      if (existsSync(indexHtml)) {
        copyFileSync(indexHtml, notFoundHtml);
      }
    },
  };
}

export default defineConfig({
  base: "/",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  plugins: [react(), ghPages404Fallback()],
});

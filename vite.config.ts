import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite-plus";

/**
 * GitHub Pages serves 404.html for any unknown path. Copy the built SPA
 * shell there so deep links like /docs/csf refresh correctly.
 */
function spaFallback(): Plugin {
  let outDir = "dist";
  return {
    name: "storybook-spa-fallback",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      copyFileSync(resolve(outDir, "index.html"), resolve(outDir, "404.html"));
    },
  };
}

export default defineConfig({
  base: process.env.PAGES_BASE ?? "/",
  plugins: [react(), spaFallback()],
  build: {
    target: "es2022",
    cssMinify: "lightningcss",
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes("node_modules/react")) return "vendor-react";
          if (id.includes("node_modules/sugar-high")) return "vendor-highlight";
        },
      },
    },
  },
  lint: {
    ignorePatterns: ["node_modules/**", "dist/**", "public/**", "scripts/**"],
  },
  fmt: {
    ignorePatterns: ["README.md", "node_modules/**", "dist/**", "public/**", "media/**"],
  },
});

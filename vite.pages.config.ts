import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: {
    outDir: "docs",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: fileURLToPath(new URL("./github-pages/main.tsx", import.meta.url)),
      formats: ["es"],
      fileName: "paper-war",
      cssFileName: "paper-war",
    },
  },
});

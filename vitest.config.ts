import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Vitest does not read the "@/*" path from tsconfig.json, so repeat it here.
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});

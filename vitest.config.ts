import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vitest/config";

// Vitest 2 bundles its own Vite copy, so the react plugin's types can clash
// with the config's expected plugin type even though they are compatible at
// runtime. Cast through unknown to keep typecheck clean.
const reactPlugin = react as unknown as () => never;

export default defineConfig({
  plugins: [reactPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    root: path.resolve(__dirname),
    include: ["app/**/*.test.{ts,tsx}", "components/**/*.test.{ts,tsx}", "lib/**/*.test.{ts,tsx}"],
    exclude: ["node_modules", ".next", ".claude"],
  },
});

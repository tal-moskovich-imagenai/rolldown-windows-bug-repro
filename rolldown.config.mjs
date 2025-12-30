import path from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "rolldown";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  input: "src/index.ts",
  platform: "node",
  treeshake: {
    moduleSideEffects: true,
  },
  external: [
    /^node:/,           // node: prefixed builtins
    /^[a-zA-Z]/,        // bare imports (lodash, etc.)
    /^@[^/]+\//,        // scoped packages (@babel/core) but NOT @/ alias
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    extensions: [".ts", ".js", ".json"],
    symlinks: true,
  },
  tsconfig: "./tsconfig.json",
  output: {
    dir: "dist",
    format: "cjs",
    sourcemap: false,
  },
});


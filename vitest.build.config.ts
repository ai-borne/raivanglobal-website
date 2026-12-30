import { defineConfig } from "vitest/config";
// Checks the finished dist/ files, so it runs after `npm run build`.
export default defineConfig({ test: { include: ["tests/build/*.test.ts"] } });

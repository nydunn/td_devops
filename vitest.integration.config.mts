import { defineConfig } from 'vitest/config';

// Tests d'intégration : nécessitent une base PostgreSQL (variable DATABASE_URL).
export default defineConfig({
  test: {
    include: ['tests/integration/**/*.test.ts'],
    fileParallelism: false,
    testTimeout: 15000,
  },
});

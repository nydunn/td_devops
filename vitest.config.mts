import { defineConfig } from 'vitest/config';

// Tests unitaires : aucune base de données nécessaire.
export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      // Code d'infrastructure couvert par les tests d'intégration, pas par les tests unitaires.
      exclude: ['src/server.ts', 'src/db.ts', 'src/pg-repository.ts'],
      thresholds: { lines: 80 },
    },
  },
});

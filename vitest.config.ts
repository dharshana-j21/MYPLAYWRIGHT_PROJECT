import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: ['shared', 'automation-engine', 'backend', 'frontend'],
    coverage: {
      provider: 'v8',
      include: ['*/src/**/*.{ts,tsx}'],
      exclude: ['**/*.d.ts', '**/index.ts', 'frontend/src/main.tsx'],
    },
  },
});

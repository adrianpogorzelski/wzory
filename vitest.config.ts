import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node', // testy DOM zmieniają to komentarzem // @vitest-environment jsdom
  },
});
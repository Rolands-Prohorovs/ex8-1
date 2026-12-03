import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'], // lcov -> coverage/lcov.info for Coveralls
      include: ['src/**/*.js'], // also count files that have no tests yet
    },
  },
});

import { describe, it, expect } from 'vitest';
import { multiply } from '../src/math/basicMathUtils.js';

describe('multiply', () => {
  it('multiplies two numbers', () => {
    expect(multiply(3, 4)).toBe(12);
  });
});



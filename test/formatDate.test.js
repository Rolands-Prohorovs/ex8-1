import { describe, it, expect } from 'vitest';
import { formatDate } from '../src/dates/formatDateUtils.js';

describe('formatDate', () => {
  it('formats a date as YYYY-MM-DD', () => {
    // Note: months are 0-based in JavaScript, so 11 = December
    const date = new Date(2026, 11, 3);
    expect(formatDate(date)).toBe('2026-12-03');
  });

  it('adds a leading zero to single-digit months and days', () => {
    const date = new Date(2026, 0, 5); // 5 January
    expect(formatDate(date)).toBe('2026-01-05');
  });
});

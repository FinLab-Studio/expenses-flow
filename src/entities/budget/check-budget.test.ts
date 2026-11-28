import { describe, expect, it } from 'vitest';
import { checkBudget } from './check-budget';

const LIMIT = 300_000;

describe('checkBudget', () => {
  it('returns ok below 80% of the limit', () => {
    expect(checkBudget(80_000, LIMIT)).toBe('ok');
  });

  it('returns warning from 80% of the limit', () => {
    expect(checkBudget(260_000, LIMIT)).toBe('warning');
  });

  it('returns exceeded above the limit', () => {
    expect(checkBudget(350_000, LIMIT)).toBe('exceeded');
  });
});

import { lombardi } from 'lombardi';
import { describe, expect, it } from 'vitest';

describe('lombardi', () => {
  it('should be a function', () => {
    expect(lombardi).toBeTypeOf('function');
  });

  it('should estimate 100 for 10', () => {
    expect(Math.abs(lombardi(100, 10) - 125)).toBeLessThanOrEqual(1);
  });

  it('should estimate 100 for 6', () => {
    expect(Math.abs(lombardi(100, 6) - 119)).toBeLessThanOrEqual(1);
  });
});

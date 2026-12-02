import { describe, expect, it } from 'vitest';
import { slugify } from '../src/utils/categories';

describe('slugify', () => {
  it.each([
    ['Prawo pracy', 'prawo-pracy'],
    ['Łączność', 'lacznosc'],
    ['  Zażółć gęślą jaźń ', 'zazolc-gesla-jazn'],
  ])('%s → %s', (input, expected) => {
    expect(slugify(input)).toBe(expected);
  });
});
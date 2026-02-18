import { calculateSum, formatName, greet } from './index';

describe('calculateSum', () => {
  it('returns sum of numbers', () => {
    expect(calculateSum([1, 2, 3])).toBe(6);
  });

  it('returns 0 for empty array', () => {
    expect(calculateSum([])).toBe(0);
  });

  it('handles negative numbers', () => {
    expect(calculateSum([-1, 1, -2, 2])).toBe(0);
  });
});

describe('formatName', () => {
  it('formats first and last name', () => {
    expect(formatName('John', 'Doe')).toBe('John Doe');
  });

  it('trims whitespace', () => {
    expect(formatName('  Jane  ', '  Smith  ')).toBe('Jane Smith');
  });
});

describe('greet', () => {
  it('returns greeting with name', () => {
    expect(greet('World')).toBe('Hello, World!');
  });

  it('handles empty string', () => {
    expect(greet('')).toBe('Hello, !');
  });
});

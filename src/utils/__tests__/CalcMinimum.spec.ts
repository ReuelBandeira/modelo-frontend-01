import { CalcMinimum } from '../CalcMinimum';

describe('CalcMinimum', () => {
  it('should return the minimum value from an array of numbers', () => {
    const result = CalcMinimum({ values: [10, 20, 5, 40, 50] });
    expect(result.toString()).toBe('5');
  });

  it('should return 0 if the array is empty', () => {
    const result = CalcMinimum({ values: [] });
    expect(result).toBe(0);
  });

  it('should handle negative numbers correctly', () => {
    const result = CalcMinimum({ values: [-10, -5, 0, 5, 10] });
    expect(result.toString()).toBe('-10');
  });

  it('should return the only number if array has one element', () => {
    const result = CalcMinimum({ values: [42] });
    expect(result.toString()).toBe('42');
  });

  it('should return the correct minimum for decimal values', () => {
    const result = CalcMinimum({ values: [1.5, 2.5, 0.5, 3.5] });
    expect(result.toString()).toBe('0.5');
  });
});

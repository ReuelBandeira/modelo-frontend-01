import { CalcRange } from '../CalcRange';

describe('CalcRange', () => {
  it('should return the range (max - min) of an array of numbers', () => {
    const result = CalcRange({ values: [10, 20, 30, 40, 50] });
    expect(result.toString()).toBe('40');
  });

  it('should return 0 if the array is empty', () => {
    const result = CalcRange({ values: [] });
    expect(result).toBe(0);
  });

  it('should handle negative numbers correctly', () => {
    const result = CalcRange({ values: [-10, -5, 0, 5, 10] });
    expect(result.toString()).toBe('20');
  });

  it('should return 0 if all elements are the same', () => {
    const result = CalcRange({ values: [5, 5, 5, 5] });
    expect(result.toString()).toBe('0');
  });

  it('should handle decimal values correctly', () => {
    const result = CalcRange({ values: [1.5, 2.5, 3.5] });
    expect(result.toString()).toBe('2');
  });
});

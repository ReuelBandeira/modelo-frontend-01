import { CalcPatternDeviation } from '../CalcPatternDeviation';

describe('CalcPatternDeviation', () => {
  it('should return 0 for empty or single-element arrays', () => {
    expect(CalcPatternDeviation({ values: [] }).toString()).toBe('0');
    expect(CalcPatternDeviation({ values: [5] }).toString()).toBe('0');
  });

  it('should calculate the correct standard deviation for a small set', () => {
    const result = CalcPatternDeviation({
      values: [10, 12, 23, 23, 16, 23, 21, 16],
    });
    expect(result.toFixed(2)).toBe('5.24');
  });

  it('should calculate the standard deviation for a known example', () => {
    const result = CalcPatternDeviation({ values: [2, 4, 4, 4, 5, 5, 7, 9] });
    expect(result.toFixed(2)).toBe('2.14');
  });

  it('should handle decimal values correctly', () => {
    const result = CalcPatternDeviation({ values: [1.5, 2.5, 3.5, 4.5, 5.5] });
    expect(result.toFixed(2)).toBe('1.58');
  });
});

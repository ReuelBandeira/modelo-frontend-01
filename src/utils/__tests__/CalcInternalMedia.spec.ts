import { CalcInternalMedia } from '../CalcInternalMedia';

describe('CalcInternalMedia', () => {
  it('should return the correct average of all values', () => {
    const result = CalcInternalMedia({ values: [10, 20, 30, 40, 50] });
    expect(result.toString()).toBe('30');
  });

  it('should return 0 if the array has one or no elements', () => {
    expect(CalcInternalMedia({ values: [] }).toString()).toBe('0');
    expect(CalcInternalMedia({ values: [10] }).toString()).toBe('10');
  });

  it('should return the correct average with decimal numbers', () => {
    const result = CalcInternalMedia({ values: [1.5, 2.5, 3.5, 4.5, 5.5] });
    expect(result.toString()).toBe('3.5');
  });

  it('should return average even if the array has only two elements', () => {
    const result = CalcInternalMedia({ values: [5, 10] });
    expect(result.toString()).toBe('7.5');
  });

  it('should handle negative numbers correctly', () => {
    const result = CalcInternalMedia({ values: [-10, -5, 0, 5, 10] });
    expect(result.toString()).toBe('0');
  });

  it('should calculate average with duplicate min and max values', () => {
    const result = CalcInternalMedia({ values: [5, 10, 5, 10, 20] });
    expect(result.toFixed(2)).toBe('10.00');
  });
});

import { CalcMaximum } from "../CalcMaximum";

describe('CalcMaximum', () => {
    it('should return the maximum value from an array of numbers', () => {
        const result = CalcMaximum({ values: [10, 20, 5, 40, 50] });
        expect(result.toString()).toBe('50');
    });
    it('should return 0 if the array is empty', () => {
        const result = CalcMaximum({ values: [] });
        expect(result.toString()).toBe('0');
    });
    it('should handle negative numbers correctly', () => {
        const result = CalcMaximum({ values: [-10, -5, 0, 5, 10] });
        expect(result.toString()).toBe('10');
    });
    it('should return the only number if array has one element', () => {
        const result = CalcMaximum({ values: [42] });
        expect(result.toString()).toBe('42');
    });
    it('should return the correct maximum for decimal values', () => {
        const result = CalcMaximum({ values: [1.5, 2.5, 0.5, 3.5] });
        expect(result.toString()).toBe('3.5');
    });
})
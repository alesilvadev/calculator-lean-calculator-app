/**
 * Tests for calculation utility functions
 */

import { calculate, formatResult } from '../../utils/calculate';

describe('calculate', () => {
  describe('addition', () => {
    it('should add two positive numbers', () => {
      const result = calculate(5, 10, 'add');
      expect(result).toBe(15);
    });

    it('should add two negative numbers', () => {
      const result = calculate(-5, -10, 'add');
      expect(result).toBe(-15);
    });

    it('should add positive and negative number', () => {
      const result = calculate(-5, 10, 'add');
      expect(result).toBe(5);
    });

    it('should add decimal numbers', () => {
      const result = calculate(3.5, 2.5, 'add');
      expect(result).toBe(6);
    });

    it('should add zero', () => {
      const result = calculate(0, 5, 'add');
      expect(result).toBe(5);
    });

    it('should add very large numbers', () => {
      const result = calculate(1000000, 500000, 'add');
      expect(result).toBe(1500000);
    });

    it('should add very small decimals', () => {
      const result = calculate(0.001, 0.002, 'add');
      expect(result).toBeCloseTo(0.003, 5);
    });

    it('should handle floating point precision', () => {
      const result = calculate(0.1, 0.2, 'add');
      expect(result).toBeCloseTo(0.3, 5);
    });
  });

  describe('subtraction', () => {
    it('should subtract two positive numbers', () => {
      const result = calculate(10, 5, 'subtract');
      expect(result).toBe(5);
    });

    it('should subtract resulting in negative', () => {
      const result = calculate(5, 10, 'subtract');
      expect(result).toBe(-5);
    });

    it('should subtract two negative numbers', () => {
      const result = calculate(-5, -10, 'subtract');
      expect(result).toBe(5);
    });

    it('should subtract negative from positive', () => {
      const result = calculate(10, -5, 'subtract');
      expect(result).toBe(15);
    });

    it('should subtract decimal numbers', () => {
      const result = calculate(10.5, 5.5, 'subtract');
      expect(result).toBe(5);
    });

    it('should subtract zero', () => {
      const result = calculate(5, 0, 'subtract');
      expect(result).toBe(5);
    });

    it('should handle equal numbers', () => {
      const result = calculate(5, 5, 'subtract');
      expect(result).toBe(0);
    });

    it('should handle very large numbers', () => {
      const result = calculate(1000000, 500000, 'subtract');
      expect(result).toBe(500000);
    });
  });

  describe('invalid operations', () => {
    it('should return 0 for null operation', () => {
      const result = calculate(5, 10, null);
      expect(result).toBe(0);
    });
  });
});

describe('formatResult', () => {
  describe('whole numbers', () => {
    it('should format whole number without decimals', () => {
      const result = formatResult(42);
      expect(result).toBe('42');
    });

    it('should format zero', () => {
      const result = formatResult(0);
      expect(result).toBe('0');
    });

    it('should format negative whole number', () => {
      const result = formatResult(-42);
      expect(result).toBe('-42');
    });

    it('should format whole number with 0 decimals', () => {
      const result = formatResult(42.0);
      expect(result).toBe('42');
    });
  });

  describe('decimal numbers', () => {
    it('should format decimal with 2 places by default', () => {
      const result = formatResult(3.14159);
      expect(result).toBe('3.14');
    });

    it('should format decimal with specified places', () => {
      const result = formatResult(3.14159, 4);
      expect(result).toBe('3.1416');
    });

    it('should remove trailing zeros', () => {
      const result = formatResult(5.10);
      expect(result).toBe('5.1');
    });

    it('should handle negative decimals', () => {
      const result = formatResult(-3.14159);
      expect(result).toBe('-3.14');
    });

    it('should handle very small decimals', () => {
      const result = formatResult(0.001, 4);
      expect(result).toBe('0.001');
    });
  });

  describe('floating point precision', () => {
    it('should handle 0.1 + 0.2 result correctly', () => {
      const sum = 0.1 + 0.2; // This is 0.30000000000000004 in JS
      const result = formatResult(sum);
      expect(result).toBe('0.3');
    });

    it('should round properly', () => {
      const result = formatResult(1.005);
      expect(parseFloat(result)).toBeCloseTo(1.0, 2);
    });
  });

  describe('custom decimal places', () => {
    it('should format with 0 decimal places', () => {
      const result = formatResult(3.14159, 0);
      expect(result).toBe('3');
    });

    it('should format with 1 decimal place', () => {
      const result = formatResult(3.14159, 1);
      expect(result).toBe('3.1');
    });

    it('should format with 4 decimal places', () => {
      const result = formatResult(3.14159, 4);
      expect(result).toBe('3.1416');
    });
  });
});

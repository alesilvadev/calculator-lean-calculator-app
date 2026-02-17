/**
 * Tests for validation utility functions
 */

import { validateNumberInput, canCalculate } from '../../utils/validation';

describe('validateNumberInput', () => {
  describe('valid inputs', () => {
    it('should accept positive integers', () => {
      const result = validateNumberInput('5');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('should accept positive decimals', () => {
      const result = validateNumberInput('123.45');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('should accept negative integers', () => {
      const result = validateNumberInput('-10');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('should accept negative decimals', () => {
      const result = validateNumberInput('-5.5');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('should accept zero', () => {
      const result = validateNumberInput('0');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('should accept decimal less than 1', () => {
      const result = validateNumberInput('0.25');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('should accept very large numbers', () => {
      const result = validateNumberInput('1000000');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('should accept very small decimals', () => {
      const result = validateNumberInput('0.001');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });
  });

  describe('invalid inputs', () => {
    it('should reject empty string', () => {
      const result = validateNumberInput('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('This field is required');
    });

    it('should reject whitespace only', () => {
      const result = validateNumberInput('   ');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('This field is required');
    });

    it('should reject non-numeric characters', () => {
      const result = validateNumberInput('abc');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Please enter a valid number');
    });

    it('should reject mixed alphanumeric', () => {
      const result = validateNumberInput('12x');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Please enter a valid number');
    });

    it('should reject special characters', () => {
      const result = validateNumberInput('@#$');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Please enter a valid number');
    });

    it('should reject text with numbers', () => {
      const result = validateNumberInput('hello123');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Please enter a valid number');
    });

    it('should reject multiple decimal points', () => {
      const result = validateNumberInput('12.34.56');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Please enter a valid number');
    });

    it('should reject emoji', () => {
      const result = validateNumberInput('5 😀');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Please enter a valid number');
    });
  });

  describe('edge cases', () => {
    it('should accept number with leading zeros', () => {
      const result = validateNumberInput('007');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('should accept negative zero', () => {
      const result = validateNumberInput('-0');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('should accept decimal ending with zero', () => {
      const result = validateNumberInput('1.0');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('should trim whitespace', () => {
      const result = validateNumberInput('  42  ');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });
  });
});

describe('canCalculate', () => {
  describe('valid state', () => {
    it('should allow calculation with add operation', () => {
      const result = canCalculate('5', '10', 'add');
      expect(result).toBe(true);
    });

    it('should allow calculation with subtract operation', () => {
      const result = canCalculate('5', '10', 'subtract');
      expect(result).toBe(true);
    });

    it('should allow calculation with decimals', () => {
      const result = canCalculate('3.5', '2.5', 'add');
      expect(result).toBe(true);
    });

    it('should allow calculation with negative numbers', () => {
      const result = canCalculate('-5', '10', 'add');
      expect(result).toBe(true);
    });
  });

  describe('invalid state', () => {
    it('should prevent calculation if first number is empty', () => {
      const result = canCalculate('', '10', 'add');
      expect(result).toBe(false);
    });

    it('should prevent calculation if second number is empty', () => {
      const result = canCalculate('5', '', 'add');
      expect(result).toBe(false);
    });

    it('should prevent calculation if both numbers are empty', () => {
      const result = canCalculate('', '', 'add');
      expect(result).toBe(false);
    });

    it('should prevent calculation if first number is invalid', () => {
      const result = canCalculate('abc', '10', 'add');
      expect(result).toBe(false);
    });

    it('should prevent calculation if second number is invalid', () => {
      const result = canCalculate('5', 'xyz', 'add');
      expect(result).toBe(false);
    });

    it('should prevent calculation if no operation is selected', () => {
      const result = canCalculate('5', '10', null);
      expect(result).toBe(false);
    });

    it('should prevent calculation if any field is invalid and no operation', () => {
      const result = canCalculate('abc', '10', null);
      expect(result).toBe(false);
    });
  });
});

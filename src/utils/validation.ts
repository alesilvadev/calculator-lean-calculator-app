/**
 * Input validation utilities for calculator
 */

import { ValidationResult } from '../types/index';

/**
 * Validates numeric input from user
 * @param input - Raw user input string
 * @returns ValidationResult with isValid and error message
 */
export function validateNumberInput(input: string): ValidationResult {
  // Check if empty
  if (!input || input.trim() === '') {
    return {
      isValid: false,
      error: 'This field is required',
    };
  }

  // Try to parse as number
  const num = parseFloat(input);
  if (isNaN(num)) {
    return {
      isValid: false,
      error: 'Please enter a valid number',
    };
  }

  // Check for invalid characters (only allow digits, minus, and decimal point)
  const trimmed = input.trim();
  if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return {
      isValid: false,
      error: 'Please enter a valid number',
    };
  }

  return {
    isValid: true,
    error: null,
  };
}

/**
 * Check if a calculation is possible with current state
 * @param firstNumber - First number input value
 * @param secondNumber - Second number input value
 * @param operation - Selected operation
 * @returns true if calculation is possible
 */
export function canCalculate(
  firstNumber: string,
  secondNumber: string,
  operation: string | null
): boolean {
  const firstValid = validateNumberInput(firstNumber).isValid;
  const secondValid = validateNumberInput(secondNumber).isValid;
  const operationSelected = operation !== null;

  return firstValid && secondValid && operationSelected;
}

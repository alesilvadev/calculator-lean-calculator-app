/**
 * Calculation logic for calculator
 */

import { Operation } from '../types/index';

/**
 * Performs arithmetic calculation on two numbers
 * @param first - First number
 * @param second - Second number
 * @param operation - Operation to perform ('add' or 'subtract')
 * @returns Calculated result
 */
export function calculate(first: number, second: number, operation: Operation): number {
  if (operation === 'add') {
    return first + second;
  }
  if (operation === 'subtract') {
    return first - second;
  }
  return 0;
}

/**
 * Formats a number for display with appropriate decimal places
 * Handles floating-point precision issues common in JavaScript
 * @param num - Number to format
 * @param decimalPlaces - Maximum decimal places (default 2)
 * @returns Formatted number string
 */
export function formatResult(num: number, decimalPlaces: number = 2): string {
  // Use toFixed to round to specified decimal places, then parseFloat to remove trailing zeros
  const rounded = parseFloat(num.toFixed(decimalPlaces));

  // If it's a whole number, don't show decimals
  if (Number.isInteger(rounded)) {
    return rounded.toString();
  }

  // Otherwise return with appropriate decimal places
  return rounded.toString();
}

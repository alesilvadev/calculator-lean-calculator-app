/**
 * Calculator Component
 * Main application component that orchestrates the calculator logic
 */

import React, { useState, useRef } from 'react';
import { Operation, CalculatorState } from '../types/index';
import { validateNumberInput, canCalculate } from '../utils/validation';
import { calculate } from '../utils/calculate';
import { InputSection } from './InputSection';
import { OperationButton } from './OperationButton';
import { ActionButtons } from './ActionButtons';
import { ResultDisplay } from './ResultDisplay';

export const Calculator: React.FC = () => {
  const [state, setState] = useState<CalculatorState>({
    firstNumber: '',
    secondNumber: '',
    operation: null,
    result: null,
    firstNumberError: null,
    secondNumberError: null,
  });

  const inputSectionRef = useRef<{
    firstInput: HTMLInputElement | null;
    secondInput: HTMLInputElement | null;
  }>(null);

  /**
   * Handle first number input change
   */
  const handleFirstNumberChange = (value: string): void => {
    // Only show error for non-empty invalid values
    let error: string | null = null;
    if (value !== '') {
      const validation = validateNumberInput(value);
      error = validation.error;
    }

    setState((prev) => ({
      ...prev,
      firstNumber: value,
      firstNumberError: error,
      result: null, // Clear result on input change
    }));
  };

  /**
   * Handle second number input change
   */
  const handleSecondNumberChange = (value: string): void => {
    // Only show error for non-empty invalid values
    let error: string | null = null;
    if (value !== '') {
      const validation = validateNumberInput(value);
      error = validation.error;
    }

    setState((prev) => ({
      ...prev,
      secondNumber: value,
      secondNumberError: error,
      result: null, // Clear result on input change
    }));
  };

  /**
   * Handle operation selection
   */
  const handleOperationSelect = (operation: Operation): void => {
    setState((prev) => ({
      ...prev,
      operation,
      result: null, // Clear result when changing operation
    }));
  };

  /**
   * Handle calculation
   */
  const handleCalculate = (): void => {
    // Validate both inputs
    const firstValidation = validateNumberInput(state.firstNumber);
    const secondValidation = validateNumberInput(state.secondNumber);

    // Update error state
    setState((prev) => ({
      ...prev,
      firstNumberError: firstValidation.error,
      secondNumberError: secondValidation.error,
    }));

    // If either input is invalid or no operation selected, stop
    if (!firstValidation.isValid || !secondValidation.isValid || !state.operation) {
      return;
    }

    // Perform calculation
    const firstNum = parseFloat(state.firstNumber);
    const secondNum = parseFloat(state.secondNumber);
    const result = calculate(firstNum, secondNum, state.operation);

    setState((prev) => ({
      ...prev,
      result,
    }));
  };

  /**
   * Handle clear/reset
   */
  const handleClear = (): void => {
    setState({
      firstNumber: '',
      secondNumber: '',
      operation: null,
      result: null,
      firstNumberError: null,
      secondNumberError: null,
    });

    // Return focus to first input
    setTimeout(() => {
      inputSectionRef.current?.firstInput?.focus();
    }, 0);
  };

  /**
   * Determine if Calculate button should be disabled
   */
  const isCalculateDisabled = !canCalculate(
    state.firstNumber,
    state.secondNumber,
    state.operation
  );

  /**
   * Handle keyboard submission (Enter key)
   */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
    if (e.key === 'Enter' && !isCalculateDisabled) {
      e.preventDefault();
      handleCalculate();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8"
        onKeyDown={handleKeyDown}
      >
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Calculator</h1>

        {/* Input Section */}
        <InputSection
          ref={inputSectionRef}
          firstNumber={state.firstNumber}
          secondNumber={state.secondNumber}
          firstNumberError={state.firstNumberError}
          secondNumberError={state.secondNumberError}
          onFirstNumberChange={handleFirstNumberChange}
          onSecondNumberChange={handleSecondNumberChange}
        />

        {/* Operation Selector */}
        <div className="flex gap-3 mt-6">
          <OperationButton
            operation="add"
            isSelected={state.operation === 'add'}
            onClick={handleOperationSelect}
            label="➕ Add"
          />
          <OperationButton
            operation="subtract"
            isSelected={state.operation === 'subtract'}
            onClick={handleOperationSelect}
            label="➖ Subtract"
          />
        </div>

        {/* Action Buttons */}
        <div className="mt-6">
          <ActionButtons
            onCalculate={handleCalculate}
            onClear={handleClear}
            isCalculateDisabled={isCalculateDisabled}
          />
        </div>

        {/* Result Display */}
        <ResultDisplay result={state.result} />
      </div>
    </div>
  );
};

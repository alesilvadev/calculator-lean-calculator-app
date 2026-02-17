/**
 * Calculator application type definitions
 */

export type Operation = 'add' | 'subtract' | null;

export interface ValidationResult {
  isValid: boolean;
  error: string | null;
}

export interface CalculatorState {
  firstNumber: string;
  secondNumber: string;
  operation: Operation;
  result: number | null;
  firstNumberError: string | null;
  secondNumberError: string | null;
}

export interface NumberInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
}

export interface OperationButtonProps {
  operation: Operation;
  isSelected: boolean;
  onClick: (operation: Operation) => void;
  label: string;
  disabled?: boolean;
}

export interface ResultDisplayProps {
  result: number | null;
}

export interface ErrorDisplayProps {
  firstNumberError: string | null;
  secondNumberError: string | null;
}

export interface ActionButtonsProps {
  onCalculate: () => void;
  onClear: () => void;
  isCalculateDisabled: boolean;
}

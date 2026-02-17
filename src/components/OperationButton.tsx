/**
 * OperationButton Component
 * Button for selecting arithmetic operation (Add or Subtract)
 */

import React from 'react';
import { OperationButtonProps } from '../types/index';
import { cn } from '../utils/cn';

export const OperationButton: React.FC<OperationButtonProps> = ({
  operation,
  isSelected,
  onClick,
  label,
  disabled = false,
}) => {
  return (
    <button
      onClick={() => onClick(operation)}
      disabled={disabled}
      aria-pressed={isSelected}
      className={cn(
        'flex-1 px-4 py-3 rounded-lg font-medium transition-colors',
        'text-base border-2 focus:outline-none focus:ring-2 focus:ring-offset-2',
        isSelected
          ? 'bg-primary-500 text-white border-primary-500 focus:ring-primary-500'
          : 'bg-white text-gray-900 border-gray-300 hover:border-gray-400 focus:ring-primary-500',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      {label}
    </button>
  );
};

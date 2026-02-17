/**
 * ActionButtons Component
 * Contains Calculate and Clear buttons
 */

import React from 'react';
import { ActionButtonsProps } from '../types/index';
import { cn } from '../utils/cn';

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  onCalculate,
  onClear,
  isCalculateDisabled,
}) => {
  return (
    <div className="flex gap-3 w-full">
      <button
        onClick={onCalculate}
        disabled={isCalculateDisabled}
        className={cn(
          'flex-1 px-4 py-3 rounded-lg font-medium text-base transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500',
          isCalculateDisabled
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-green-600 text-white hover:bg-green-700 active:bg-green-800'
        )}
      >
        Calculate
      </button>
      <button
        onClick={onClear}
        className={cn(
          'flex-1 px-4 py-3 rounded-lg font-medium text-base transition-colors',
          'bg-gray-200 text-gray-900 hover:bg-gray-300 active:bg-gray-400',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500'
        )}
      >
        Clear
      </button>
    </div>
  );
};

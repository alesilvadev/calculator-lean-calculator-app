/**
 * ResultDisplay Component
 * Displays the calculated result
 */

import React from 'react';
import { ResultDisplayProps } from '../types/index';
import { formatResult } from '../utils/calculate';

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  if (result === null) {
    return null;
  }

  return (
    <div className="w-full mt-6 p-4 rounded-lg bg-blue-50 border-2 border-primary-300">
      <p className="text-sm text-gray-600 font-medium mb-2">Result</p>
      <p
        className="text-4xl font-bold text-primary-600"
        role="status"
        aria-live="polite"
      >
        {formatResult(result)}
      </p>
    </div>
  );
};

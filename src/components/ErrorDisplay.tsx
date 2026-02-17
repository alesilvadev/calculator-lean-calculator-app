/**
 * ErrorDisplay Component
 * Displays validation errors for both number inputs
 */

import React from 'react';
import { ErrorDisplayProps } from '../types/index';

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  firstNumberError,
  secondNumberError,
}) => {
  const hasError = firstNumberError || secondNumberError;

  if (!hasError) {
    return null;
  }

  return (
    <div className="rounded-lg bg-red-50 border border-red-200 p-4 mt-4">
      {firstNumberError && (
        <p className="text-red-700 text-sm font-medium">{firstNumberError}</p>
      )}
      {secondNumberError && (
        <p className="text-red-700 text-sm font-medium">{secondNumberError}</p>
      )}
    </div>
  );
};

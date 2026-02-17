/**
 * NumberInput Component
 * Controlled input component for numeric values with label and error display
 */

import React from 'react';
import { NumberInputProps } from '../types/index';
import { cn } from '../utils/cn';

export const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  ({ label, value, onChange, error, placeholder = '0', disabled = false }, ref) => {
    const hasError = !!error;
    const inputId = `input-${label.toLowerCase().replace(/\s+/g, '-')}`;

    return (
      <div className="w-full">
        <label htmlFor={inputId} className="block text-sm font-medium text-gray-900 mb-2">{label}</label>
        <input
          ref={ref}
          id={inputId}
          type="number"
          step="any"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={hasError ? `${inputId}-error` : undefined}
          className={cn(
            'w-full px-4 py-3 rounded-lg border-2 transition-colors',
            'text-lg font-medium text-gray-900 placeholder-gray-400',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-0',
            hasError
              ? 'border-red-500 bg-red-50 focus:border-red-500'
              : 'border-gray-300 bg-white focus:border-primary-500',
            disabled && 'bg-gray-100 text-gray-500 cursor-not-allowed'
          )}
        />
        {hasError && (
          <p
            id={`${inputId}-error`}
            className="text-sm text-red-600 mt-1"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

NumberInput.displayName = 'NumberInput';

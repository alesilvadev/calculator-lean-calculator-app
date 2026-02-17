/**
 * InputSection Component
 * Contains the two number input fields and error display
 */

import React from 'react';
import { NumberInput } from './NumberInput';
import { ErrorDisplay } from './ErrorDisplay';

interface InputSectionProps {
  firstNumber: string;
  secondNumber: string;
  firstNumberError: string | null;
  secondNumberError: string | null;
  onFirstNumberChange: (value: string) => void;
  onSecondNumberChange: (value: string) => void;
}

export const InputSection = React.forwardRef<
  { firstInput: HTMLInputElement | null; secondInput: HTMLInputElement | null },
  InputSectionProps
>(
  (
    {
      firstNumber,
      secondNumber,
      firstNumberError,
      secondNumberError,
      onFirstNumberChange,
      onSecondNumberChange,
    },
    ref
  ) => {
    const firstInputRef = React.useRef<HTMLInputElement>(null);
    const secondInputRef = React.useRef<HTMLInputElement>(null);

    React.useImperativeHandle(ref, () => ({
      firstInput: firstInputRef.current,
      secondInput: secondInputRef.current,
    }));

    return (
      <div className="w-full space-y-4">
        <NumberInput
          ref={firstInputRef}
          label="First Number"
          value={firstNumber}
          onChange={onFirstNumberChange}
          error={firstNumberError ?? undefined}
          placeholder="Enter a number"
        />

        <NumberInput
          ref={secondInputRef}
          label="Second Number"
          value={secondNumber}
          onChange={onSecondNumberChange}
          error={secondNumberError ?? undefined}
          placeholder="Enter a number"
        />

        <ErrorDisplay
          firstNumberError={firstNumberError}
          secondNumberError={secondNumberError}
        />
      </div>
    );
  }
);

InputSection.displayName = 'InputSection';

/**
 * Tests for Calculator component
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Calculator } from '../../components/Calculator';

describe('Calculator Component', () => {
  beforeEach(() => {
    render(<Calculator />);
  });

  describe('rendering', () => {
    it('should render calculator title', () => {
      expect(screen.getByRole('heading', { name: /calculator/i })).toBeInTheDocument();
    });

    it('should render both input fields', () => {
      expect(screen.getByLabelText(/first number/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/second number/i)).toBeInTheDocument();
    });

    it('should render operation buttons', () => {
      const buttons = screen.getAllByRole('button');
      const addBtn = buttons.find((btn) => btn.textContent?.includes('Add'));
      const subtractBtn = buttons.find((btn) => btn.textContent?.includes('Subtract'));
      expect(addBtn).toBeInTheDocument();
      expect(subtractBtn).toBeInTheDocument();
    });

    it('should render action buttons', () => {
      const buttons = screen.getAllByRole('button');
      const calculateBtn = buttons.find((btn) => btn.textContent?.trim() === 'Calculate');
      const clearBtn = buttons.find((btn) => btn.textContent?.trim() === 'Clear');
      expect(calculateBtn).toBeInTheDocument();
      expect(clearBtn).toBeInTheDocument();
    });

    it('should not show result initially', () => {
      expect(screen.queryByText(/result/i)).not.toBeInTheDocument();
    });

    it('should disable calculate button initially', () => {
      const buttons = screen.getAllByRole('button');
      const calculateButton = buttons.find((btn) => btn.textContent?.trim() === 'Calculate');
      expect(calculateButton).toBeDisabled();
    });
  });

  describe('input handling', () => {
    it('should update first input value', async () => {
      const firstInput = screen.getByLabelText(/first number/i) as HTMLInputElement;
      await userEvent.type(firstInput, '5');
      expect(firstInput.value).toBe('5');
    });

    it('should update second input value', async () => {
      const secondInput = screen.getByLabelText(/second number/i) as HTMLInputElement;
      await userEvent.type(secondInput, '10');
      expect(secondInput.value).toBe('10');
    });

    it('should allow decimal input', async () => {
      const firstInput = screen.getByLabelText(/first number/i) as HTMLInputElement;
      await userEvent.type(firstInput, '3.5');
      expect(firstInput.value).toBe('3.5');
    });

    it('should allow negative input', async () => {
      const firstInput = screen.getByLabelText(/first number/i) as HTMLInputElement;
      await userEvent.type(firstInput, '-5');
      expect(firstInput.value).toBe('-5');
    });
  });

  describe('operation selection', () => {
    it('should select add operation', async () => {
      const buttons = screen.getAllByRole('button');
      const addButton = buttons.find((btn) => btn.textContent?.includes('Add'))!;
      await userEvent.click(addButton);
      expect(addButton).toHaveAttribute('aria-pressed', 'true');
    });

    it('should select subtract operation', async () => {
      const buttons = screen.getAllByRole('button');
      const subtractButton = buttons.find((btn) => btn.textContent?.includes('Subtract'))!;
      await userEvent.click(subtractButton);
      expect(subtractButton).toHaveAttribute('aria-pressed', 'true');
    });

    it('should deselect previous operation when selecting new one', async () => {
      const buttons = screen.getAllByRole('button');
      const addButton = buttons.find((btn) => btn.textContent?.includes('Add'))!;
      const subtractButton = buttons.find((btn) => btn.textContent?.includes('Subtract'))!;

      await userEvent.click(addButton);
      expect(addButton).toHaveAttribute('aria-pressed', 'true');

      await userEvent.click(subtractButton);
      expect(addButton).toHaveAttribute('aria-pressed', 'false');
      expect(subtractButton).toHaveAttribute('aria-pressed', 'true');
    });
  });

  describe('calculation', () => {
    it('should calculate addition result', async () => {
      const firstInput = screen.getByLabelText(/first number/i);
      const secondInput = screen.getByLabelText(/second number/i);
      const buttons = screen.getAllByRole('button');
      const addButton = buttons.find((btn) => btn.textContent?.includes('Add'))!;
      const calculateButton = buttons.find((btn) => btn.textContent?.trim() === 'Calculate')!;

      await userEvent.type(firstInput, '5');
      await userEvent.type(secondInput, '10');
      await userEvent.click(addButton);
      await userEvent.click(calculateButton);

      await waitFor(() => {
        expect(screen.getByText('15')).toBeInTheDocument();
      });
    });

    it('should calculate subtraction result', async () => {
      const firstInput = screen.getByLabelText(/first number/i);
      const secondInput = screen.getByLabelText(/second number/i);
      const buttons = screen.getAllByRole('button');
      const subtractButton = buttons.find((btn) => btn.textContent?.includes('Subtract'))!;
      const calculateButton = buttons.find((btn) => btn.textContent?.trim() === 'Calculate')!;

      await userEvent.type(firstInput, '10');
      await userEvent.type(secondInput, '3');
      await userEvent.click(subtractButton);
      await userEvent.click(calculateButton);

      await waitFor(() => {
        expect(screen.getByText('7')).toBeInTheDocument();
      });
    });

    it('should handle decimal results', async () => {
      const firstInput = screen.getByLabelText(/first number/i);
      const secondInput = screen.getByLabelText(/second number/i);
      const buttons = screen.getAllByRole('button');
      const addButton = buttons.find((btn) => btn.textContent?.includes('Add'))!;
      const calculateButton = buttons.find((btn) => btn.textContent?.trim() === 'Calculate')!;

      await userEvent.type(firstInput, '3.5');
      await userEvent.type(secondInput, '2.5');
      await userEvent.click(addButton);
      await userEvent.click(calculateButton);

      await waitFor(() => {
        expect(screen.getByText('6')).toBeInTheDocument();
      });
    });

    it('should calculate with negative numbers', async () => {
      const firstInput = screen.getByLabelText(/first number/i);
      const secondInput = screen.getByLabelText(/second number/i);
      const buttons = screen.getAllByRole('button');
      const addButton = buttons.find((btn) => btn.textContent?.includes('Add'))!;
      const calculateButton = buttons.find((btn) => btn.textContent?.trim() === 'Calculate')!;

      await userEvent.type(firstInput, '-5');
      await userEvent.type(secondInput, '10');
      await userEvent.click(addButton);
      await userEvent.click(calculateButton);

      await waitFor(() => {
        expect(screen.getByText('5')).toBeInTheDocument();
      });
    });

    it('should disable calculate button when input becomes invalid after valid state', async () => {
      const firstInput = screen.getByLabelText(/first number/i);
      const secondInput = screen.getByLabelText(/second number/i);
      const buttons = screen.getAllByRole('button');
      const addButton = buttons.find((btn) => btn.textContent?.includes('Add'))!;
      const calculateButton = buttons.find((btn) => btn.textContent?.trim() === 'Calculate')!;

      await userEvent.type(firstInput, '5');
      await userEvent.type(secondInput, '10');
      await userEvent.click(addButton);

      expect(calculateButton).not.toBeDisabled();

      await userEvent.clear(secondInput);
      expect(calculateButton).toBeDisabled();
    });
  });

  describe('clear functionality', () => {
    it('should clear all inputs and result', async () => {
      const firstInput = screen.getByLabelText(/first number/i) as HTMLInputElement;
      const secondInput = screen.getByLabelText(/second number/i) as HTMLInputElement;
      const buttons = screen.getAllByRole('button');
      const addButton = buttons.find((btn) => btn.textContent?.includes('Add'))!;
      const calculateButton = buttons.find((btn) => btn.textContent?.trim() === 'Calculate')!;
      const clearButton = buttons.find((btn) => btn.textContent?.trim() === 'Clear')!;

      await userEvent.type(firstInput, '5');
      await userEvent.type(secondInput, '10');
      await userEvent.click(addButton);
      await userEvent.click(calculateButton);

      await waitFor(() => {
        expect(screen.getByText('15')).toBeInTheDocument();
      });

      await userEvent.click(clearButton);

      expect(firstInput.value).toBe('');
      expect(secondInput.value).toBe('');
      expect(addButton).toHaveAttribute('aria-pressed', 'false');
      expect(screen.queryByText('15')).not.toBeInTheDocument();
      expect(calculateButton).toBeDisabled();
    });

    it('should focus first input after clear', async () => {
      const firstInput = screen.getByLabelText(/first number/i);
      const buttons = screen.getAllByRole('button');
      const clearButton = buttons.find((btn) => btn.textContent?.trim() === 'Clear')!;

      await userEvent.type(firstInput, '5');
      await userEvent.click(clearButton);

      await waitFor(() => {
        expect(firstInput).toHaveFocus();
      });
    });
  });

  describe('error handling', () => {
    it('should prevent calculation without operation selected', async () => {
      const firstInput = screen.getByLabelText(/first number/i);
      const secondInput = screen.getByLabelText(/second number/i);
      const buttons = screen.getAllByRole('button');
      const calculateButton = buttons.find((btn) => btn.textContent?.trim() === 'Calculate')!;

      await userEvent.type(firstInput, '5');
      await userEvent.type(secondInput, '10');

      expect(calculateButton).toBeDisabled();
    });

    it('should enable calculate when all conditions are met', async () => {
      const firstInput = screen.getByLabelText(/first number/i);
      const secondInput = screen.getByLabelText(/second number/i);
      const buttons = screen.getAllByRole('button');
      const addButton = buttons.find((btn) => btn.textContent?.includes('Add'))!;
      const calculateButton = buttons.find((btn) => btn.textContent?.trim() === 'Calculate')!;

      expect(calculateButton).toBeDisabled();

      await userEvent.type(firstInput, '5');
      expect(calculateButton).toBeDisabled();

      await userEvent.type(secondInput, '10');
      expect(calculateButton).toBeDisabled();

      await userEvent.click(addButton);
      expect(calculateButton).not.toBeDisabled();
    });
  });

  describe('result clearing', () => {
    it('should clear result when input changes', async () => {
      const firstInput = screen.getByLabelText(/first number/i);
      const secondInput = screen.getByLabelText(/second number/i);
      const buttons = screen.getAllByRole('button');
      const addButton = buttons.find((btn) => btn.textContent?.includes('Add'))!;
      const calculateButton = buttons.find((btn) => btn.textContent?.trim() === 'Calculate')!;

      await userEvent.type(firstInput, '5');
      await userEvent.type(secondInput, '10');
      await userEvent.click(addButton);
      await userEvent.click(calculateButton);

      await waitFor(() => {
        expect(screen.getByText('15')).toBeInTheDocument();
      });

      await userEvent.clear(firstInput);
      expect(screen.queryByText('15')).not.toBeInTheDocument();
    });

    it('should clear result when operation changes', async () => {
      const firstInput = screen.getByLabelText(/first number/i);
      const secondInput = screen.getByLabelText(/second number/i);
      const buttons = screen.getAllByRole('button');
      const addButton = buttons.find((btn) => btn.textContent?.includes('Add'))!;
      const subtractButton = buttons.find((btn) => btn.textContent?.includes('Subtract'))!;
      const calculateButton = buttons.find((btn) => btn.textContent?.trim() === 'Calculate')!;

      await userEvent.type(firstInput, '5');
      await userEvent.type(secondInput, '10');
      await userEvent.click(addButton);
      await userEvent.click(calculateButton);

      await waitFor(() => {
        expect(screen.getByText('15')).toBeInTheDocument();
      });

      await userEvent.click(subtractButton);
      expect(screen.queryByText('15')).not.toBeInTheDocument();
    });
  });

  describe('accessibility', () => {
    it('should have proper labels for inputs', async () => {
      const firstInput = screen.getByLabelText(/first number/i);
      const secondInput = screen.getByLabelText(/second number/i);
      expect(firstInput).toHaveAttribute('id');
      expect(secondInput).toHaveAttribute('id');
    });

    it('should have role="status" on result display', async () => {
      const firstInput = screen.getByLabelText(/first number/i);
      const secondInput = screen.getByLabelText(/second number/i);
      const buttons = screen.getAllByRole('button');
      const addButton = buttons.find((btn) => btn.textContent?.includes('Add'))!;
      const calculateButton = buttons.find((btn) => btn.textContent?.trim() === 'Calculate')!;

      await userEvent.type(firstInput, '5');
      await userEvent.type(secondInput, '10');
      await userEvent.click(addButton);
      await userEvent.click(calculateButton);

      await waitFor(() => {
        const result = screen.getByText('15');
        expect(result).toHaveAttribute('role', 'status');
        expect(result).toHaveAttribute('aria-live', 'polite');
      });
    });
  });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TextField } from '@mui/material';

import { MaskedSampleInput } from './index';

describe('MaskedSampleInput Component', () => {
  it.each([
    {
      description: 'vírgula como separador decimal',
      separator: ',',
      typedValue: '123,45',
      unmaskedValue: 123.45,
    },
    {
      description: 'ponto como separador decimal',
      separator: '.',
      typedValue: '678.9',
      unmaskedValue: 678.9,
    },
  ])(
    'deve formatar o input usando $description',
    async ({ separator, typedValue, unmaskedValue }) => {
      const user = userEvent.setup();
      const handleAccept = vi.fn();

      render(
        <TextField
          label="Valor da Amostra"
          name="sample"
          InputProps={{
            inputComponent: MaskedSampleInput as any,
            inputProps: {
              onAccept: handleAccept,
              decimalSeparator: separator,
            },
          }}
        />
      );

      const inputElement = screen.getByLabelText('Valor da Amostra');

      await user.type(inputElement, typedValue);

      expect(inputElement).toHaveValue(typedValue);

      const lastCallArgs = handleAccept.mock.lastCall;
      expect(lastCallArgs?.[0]).toBe(unmaskedValue);
    }
  );
});

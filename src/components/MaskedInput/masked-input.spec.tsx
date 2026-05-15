import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TextField } from '@mui/material';

import { MaskedInput } from './index';

describe('MaskedInput Component', () => {
  it('deve aplicar a máscara ao input e chamar onAccept com o valor não mascarado', async () => {
    const user = userEvent.setup();
    const handleAccept = vi.fn();
    const phoneMask = '(00) 00000-0000';
    const typedValue = '(11) 98765-4321';
    const maskedValue = '(11) 98765-4321';

    render(
      <TextField
        label="Telefone"
        name="phone"
        InputProps={{
          inputComponent: MaskedInput as any,
          inputProps: {
            mask: phoneMask,
            onAccept: handleAccept,
          },
        }}
      />
    );

    const inputElement = screen.getByLabelText('Telefone');

    await user.type(inputElement, typedValue);

    expect(inputElement).toHaveValue(maskedValue);

    expect(handleAccept).toHaveBeenCalled();

    const lastCallArgs = handleAccept.mock.lastCall;
    expect(lastCallArgs?.[0]).toBe(typedValue);
  });

  it('deve funcionar com uma máscara e valor diferentes', async () => {
    const user = userEvent.setup();
    const handleAccept = vi.fn();
    const dateMask = '00/00/0000';
    const typedValue = '28/08/2025';
    const maskedValue = '28/08/2025';

    render(
      <TextField
        label="Data"
        name="date"
        InputProps={{
          inputComponent: MaskedInput as any,
          inputProps: {
            mask: dateMask,
            onAccept: handleAccept,
          },
        }}
      />
    );
    const inputElement = screen.getByLabelText('Data');
    await user.type(inputElement, typedValue);

    expect(inputElement).toHaveValue(maskedValue);
    const lastCallArgs = handleAccept.mock.lastCall;
    expect(lastCallArgs?.[0]).toBe(typedValue);
  });
});

import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createTheme } from '@mui/material/styles';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { Select } from './index';
import { themeOptions } from '../../../test-utils/mocks/themeMock';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));
vi.mock('lucide-react', () => ({
  TriangleAlert: () => <div data-testid="error-adornment-icon" />,
}));

describe('Select Component', () => {
  const testTheme = createTheme(themeOptions);
  const mockOptions = [
    { value: 'val1', text: 'Opção 1' },
    { value: 'val2', text: 'Opção 2' },
    { value: 'val3', text: 'Opção 3' },
  ];
  const ThemeWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
          <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
        </MuiThemeProvider>
  );

  it('deve renderizar opções e atualizar o valor do formulário ao selecionar', async () => {
    const user = userEvent.setup();
    const TestComponent = () => {
      const { control, watch } = useForm({ defaultValues: { mySelectField: 'val1' } });
      const selectedValue = watch('mySelectField');
      return (
        <div>
          <Select
            id="test-select"
            label="Meu Select"
            options={mockOptions}
            control={control}
            controlName="mySelectField"
          />
          <div data-testid="selected-value">{selectedValue}</div>
        </div>
      );
    };
    render(<TestComponent />, { wrapper: ThemeWrapper });

    const selectElement = screen.getByRole('combobox', { name: /meu select/i });
    await user.click(selectElement);
    const option2 = await screen.findByRole('option', { name: 'Opção 2' });
    await user.click(option2);

    expect(screen.getByTestId('selected-value')).toHaveTextContent('val2');
  });

  it('deve mostrar a mensagem e o ícone de erro quando o campo for inválido', async () => {
    const schema = yup.object({ mySelectField: yup.string().required('Campo obrigatório') });
    const TestComponentWithError = () => {
      const { control } = useForm({
        defaultValues: { mySelectField: '' },
        mode: 'onBlur',
        resolver: yupResolver(schema),
      });
      return (
        <Select
          id="test-select"
          label="Meu Select"
          options={mockOptions}
          control={control}
          controlName="mySelectField"
          hasAdornmentError
        />
      );
    };
    render(<TestComponentWithError />, { wrapper: ThemeWrapper });

    const selectElement = screen.getByRole('combobox', { name: /meu select/i });
    fireEvent.blur(selectElement);

    expect(await screen.findByText('Campo obrigatório')).toBeInTheDocument();
    expect(screen.getByTestId('error-adornment-icon')).toBeInTheDocument();
  });

  it('não deve permitir a alteração do valor quando a prop readOnlyView for true', async () => {
    const user = userEvent.setup();
    const TestComponent = () => {
      const { control, watch } = useForm({ defaultValues: { mySelectField: 'val1' } });
      const selectedValue = watch('mySelectField');
      return (
        <div>
          <Select
            id="test-select"
            label="Meu Select"
            options={mockOptions}
            control={control}
            controlName="mySelectField"
            readOnlyView
          />
          <div data-testid="selected-value">{selectedValue}</div>
        </div>
      );
    };
    render(<TestComponent />, { wrapper: ThemeWrapper });

    const selectElement = screen.getByRole('combobox', { name: /meu select/i });
    await user.click(selectElement);
    const option2 = await screen.findByRole('option', { name: 'Opção 2' });
    await user.click(option2);

    expect(screen.getByTestId('selected-value')).toHaveTextContent('val1');
  });
});

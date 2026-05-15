import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { SelectMultipleEdit } from './index';
import { themeOptions } from '../../../../../../../../test-utils/mocks/themeMock';
import { ButtonsEnum } from '@/enums/button';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

type TestFormValues = {
  myMultiSelect: string[];
};

describe('SelectMultiple Component', () => {
  const testTheme = createTheme(themeOptions);
  const mockOptions = [
    { value: 'id_1', text: 'Opção 1' },
    { value: 'id_2', text: 'Opção 2' },
    { value: 'id_3', text: 'Opção 3' },
  ];

  const ThemeWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  const TestComponent = ({
    defaultValues = { myMultiSelect: [] },
    canShowTags = true,
  }: {
    defaultValues?: TestFormValues;
    canShowTags?: boolean;
  }) => {
    const { control, watch } = useForm<TestFormValues>({ defaultValues });
    const selectedValues = watch('myMultiSelect');

    return (
      <div>
        <SelectMultipleEdit
          label="Meu MultiSelect"
          options={mockOptions}
          control={control}
          controlName="myMultiSelect"
          canShowTags={canShowTags}
        />
        <div data-testid="selected-values">{JSON.stringify(selectedValues)}</div>
      </div>
    );
  };

  it('deve permitir selecionar e desmarcar múltiplas opções', async () => {
    const user = userEvent.setup();
    render(<TestComponent />, { wrapper: ThemeWrapper });

    const combobox = screen.getByRole('combobox', { name: /meu multiselect/i });
    await user.click(combobox);

    const option1 = await screen.findByRole('option', { name: 'Opção 1' });
    const option2 = await screen.findByRole('option', { name: 'Opção 2' });

    await user.click(within(option1).getByRole('checkbox'));
    expect(screen.getByTestId('selected-values')).toHaveTextContent('["id_1"]');

    await user.click(within(option2).getByRole('checkbox'));
    expect(screen.getByTestId('selected-values')).toHaveTextContent(
      JSON.stringify(['id_1', 'id_2'])
    );

    await user.click(within(option1).getByRole('checkbox'));
    expect(screen.getByTestId('selected-values')).toHaveTextContent('["id_2"]');
  });

  it('deve limpar todas as seleções ao clicar no botão "Limpar Filtro"', async () => {
    const user = userEvent.setup();
    render(<TestComponent defaultValues={{ myMultiSelect: ['id_1', 'id_3'] }} />, {
      wrapper: ThemeWrapper,
    });

    const combobox = screen.getByRole('combobox', { name: /meu multiselect/i });
    await user.click(combobox);

    const cleanButton = await screen.findByText(new RegExp(ButtonsEnum.CleanFilter, 'i'));
    await user.click(cleanButton);

    expect(screen.getByTestId('selected-values')).toHaveTextContent('[]');
  });
});

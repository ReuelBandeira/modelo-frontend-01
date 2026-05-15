import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { SelectAutocomplete } from './index';
import { themeOptions } from '@/test-utils/mocks/themeMock';
import { IWorkstationAvnav } from '@/interfaces/AvNav/IWorkstations';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));
vi.mock('../badge', () => ({
  Badge: ({ type }: { type: string }) => <div data-testid={`badge-${type}`} />,
}));
vi.mock('@/assets/icons/close', () => ({
  CloseIcon: () => <button aria-label="Limpar" />,
}));

describe('SelectAutocomplete Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <ThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </ThemeProvider>
  );

  const mockOptions = [
    {
      value: '1',
      text: 'Posto 1 (Rascunho e Bottleneck)',
      workstationItem: {
        id: 0,
        name: 'Posto 2 - (Alta Amplitude)',
        amplitude: 4,
        bottleneck: {
          id: 0,
          amplitude: 4,
          name: 'Posto Teste',
          standardTime: 1
        },
        isAvnav: {
          id: 0,
          workId: 1,
          cronId: 1,
          status:1,
          maskType: 1,
          createdAt: '1-1-2001',
          update: null
        }
      } as IWorkstationAvnav,
    },
    {
      value: '2',
      text: 'Posto 2 (Amplitude Alta)',
      workstationItem: {
        id: 0,
        name: 'Posto 2 - (Alta Amplitude)',
        amplitude: 4,
        bottleneck: {
          id: 0,
          amplitude: 4,
          name: 'Posto Teste',
          standardTime: 1
        },
        isAvnav: {
          id: 0,
          workId: 1,
          cronId: 1,
          status:1,
          maskType: 1,
          createdAt: '1-1-2001',
          update: null
        }
      }  as IWorkstationAvnav,
    },
    {
      value: '3',
      text: 'Posto 3 (Normal)',
      workstationItem: {
        id: 0,
        name: 'Posto 2 - (Alta Amplitude)',
        amplitude: 4,
        bottleneck: {
          id: 0,
          amplitude: 4,
          name: 'Posto Teste',
          standardTime: 1
        },
        isAvnav: {
          id: 0,
          workId: 1,
          cronId: 1,
          status: 1,
          maskType: 1,
          createdAt: '1-1-2001',
          update: null
        }
      } as IWorkstationAvnav,
    },
  ];

  type TestFormValues = { autocompleteField: string };

  const TestComponent = ({ onInputChange = vi.fn(), onChangeAutocomplete = vi.fn() }) => {
    const { control, watch } = useForm<TestFormValues>({
      defaultValues: { autocompleteField: '' },
    });
    const selectedValue = watch('autocompleteField');

    return (
      <div>
        <SelectAutocomplete
          label="Meu Autocomplete"
          control={control}
          controlName="autocompleteField"
          options={mockOptions}
          noOptionsText="Sem opções"
          onInputChange={onInputChange}
          onChangeAutocomplete={onChangeAutocomplete}
          hasCleanButton
        />
        <div data-testid="selected-value">{selectedValue}</div>
      </div>
    );
  };

  it('deve selecionar uma opção e atualizar o valor do formulário', async () => {
    const user = userEvent.setup();
    const onChangeAutocomplete = vi.fn();
    render(<TestComponent onChangeAutocomplete={onChangeAutocomplete} />, { wrapper: TestWrapper });

    const combobox = screen.getByRole('combobox', { name: /meu autocomplete/i });
    await user.click(combobox);

    const option2 = await screen.findByRole('option', { name: /posto 2/i });

    await user.click(option2);

    expect(screen.getByTestId('selected-value')).toHaveTextContent('2');
    expect(onChangeAutocomplete).toHaveBeenCalled();
    expect(onChangeAutocomplete.mock.calls[0][0]).toBe('2');
  });

  it('deve exibir as badges corretas para cada tipo de opção', async () => {
  const user = userEvent.setup();
  render(<TestComponent />, { wrapper: TestWrapper });

  const combobox = screen.getByRole('combobox', { name: /meu autocomplete/i });
  await user.click(combobox);

  const option1 = await screen.findByRole('option', { name: /posto 1/i });
  const option2 = screen.getByRole('option', { name: /posto 2/i });
  const option3 = screen.getByRole('option', { name: /posto 3/i });

  // Todas devem ter draft (pois isAvnav sempre existe)
  expect(within(option1).getByTestId('badge-draft')).toBeInTheDocument();
  expect(within(option2).getByTestId('badge-draft')).toBeInTheDocument();
  expect(within(option3).getByTestId('badge-draft')).toBeInTheDocument();

  // Todas devem ter bottleneck (pois id === bottleneck.id)
  expect(within(option1).getByTestId('badge-bottleneck')).toBeInTheDocument();
  expect(within(option2).getByTestId('badge-bottleneck')).toBeInTheDocument();
  expect(within(option3).getByTestId('badge-bottleneck')).toBeInTheDocument();

  // Nenhuma deve ter amplitude (nunca será renderizada)
  expect(within(option1).queryByTestId('badge-amplitude')).toBeNull();
  expect(within(option2).queryByTestId('badge-amplitude')).toBeNull();
  expect(within(option3).queryByTestId('badge-amplitude')).toBeNull();
});


  it('deve limpar o input ao clicar no botão de limpar', async () => {
    const user = userEvent.setup();
    render(<TestComponent />, { wrapper: TestWrapper });

    const combobox = screen.getByRole('combobox', { name: /meu autocomplete/i });
    await user.click(combobox);
    const option1 = await screen.findByRole('option', { name: /posto 1/i });
    await user.click(option1);

    expect(screen.getByTestId('selected-value')).toHaveTextContent('1');

    const clearButton = screen.getByRole('button', { name: 'Limpar' });
    await user.click(clearButton);

    expect(screen.getByTestId('selected-value')).toHaveTextContent('');
  });
});

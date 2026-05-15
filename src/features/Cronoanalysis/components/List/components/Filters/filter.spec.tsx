import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { MemoryRouter, useSearchParams } from 'react-router-dom';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { CronoanalysisFilter, getCronoanalysisFiltersSchema } from './index';
import { themeOptions } from '@/test-utils/mocks/themeMock';
import { useStatus } from '@/hooks/useStatus';
import { FilterEnum } from '@/features/Collections/enums/filters';

vi.mock('@/hooks/useStatus');
vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));
vi.mock('../../../../constants/filter', () => ({
  Filter: [
    { value: 'CronStatus', text: 'Status' },
    { value: 'Code', text: 'Produto' },
  ],
}));

vi.mock('react-router-dom', async (importActual) => {
  const actual = await importActual<typeof import('react-router-dom')>();
  return {
    ...actual,
    useSearchParams: vi.fn(),
  };
});

describe('CronoanalysisFilter Component', () => {
  const testTheme = createTheme(themeOptions);
  const mockStatusCrono = { 1: 'Aprovado', 2: 'Pendente' };
  const mockSetSearchParams = vi.fn();

  const TestWrapper = ({ children }: { children: React.ReactNode }) => {
    const schema = getCronoanalysisFiltersSchema(mockStatusCrono);
    const methods = useForm({ resolver: yupResolver(schema) });
    return (
      <MemoryRouter>
        <ThemeProvider theme={testTheme}>
          <StyledThemeProvider theme={testTheme}>
            <FormProvider {...methods}>{children}</FormProvider>
          </StyledThemeProvider>
        </ThemeProvider>
      </MemoryRouter>
    );
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useStatus).mockReturnValue({ STATUS_CRONO: mockStatusCrono });
    // 2. Antes de cada teste, definimos o comportamento PADRÃO do nosso espião.
    vi.mocked(useSearchParams).mockReturnValue([new URLSearchParams(), mockSetSearchParams]);
  });

  it('deve renderizar o input de Status e submeter o filtro', async () => {
    const user = userEvent.setup();
    render(<CronoanalysisFilter />, { wrapper: TestWrapper });

    const filterTypeSelect = screen.getByRole('combobox', { name: FilterEnum.Filter });
    await user.click(filterTypeSelect);
    const statusOption = await screen.findByRole('option', { name: 'Status' });
    await user.click(statusOption);
    const statusSelect = await screen.findByRole('combobox', { name: FilterEnum.SeacherStatus });
    await user.click(statusSelect);
    const approvedOption = await screen.findByRole('option', { name: 'Aprovado' });
    await user.click(approvedOption);
    const searchButton = screen.getByRole('button');
    await user.click(searchButton);

    await waitFor(() => {
      expect(mockSetSearchParams).toHaveBeenCalledTimes(1);
    });
    const lastCall = mockSetSearchParams.mock.calls[0][0];
    const newParams = lastCall(new URLSearchParams());
    expect(newParams.get('CronStatus')).toBe('1');
  });

  it('deve remover um filtro ao clicar no "X" do FilterContent', async () => {
    const user = userEvent.setup();
    const initialSearchParams = new URLSearchParams({ Code: 'Produto XYZ' });
    vi.mocked(useSearchParams).mockReturnValue([initialSearchParams, mockSetSearchParams]);

    render(<CronoanalysisFilter />, { wrapper: TestWrapper });

    const filterChip = screen.getByText(/common.filters.labels.searchProduct - Produto XYZ/i);
    expect(filterChip).toBeInTheDocument();

    const closeIcon = within(filterChip).getByTestId('CloseIcon');
    await user.click(closeIcon);

    await waitFor(() => {
      expect(mockSetSearchParams).toHaveBeenCalledTimes(1);
    });
    const lastCall = mockSetSearchParams.mock.calls[0][0];
    const newParams = lastCall(new URLSearchParams({ Code: 'Produto XYZ' }));
    expect(newParams.get('Code')).toBeNull();
  });
});

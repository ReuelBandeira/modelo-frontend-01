import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useForm, FormProvider } from 'react-hook-form';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

import { FilterDashboard } from './index';
import { themeOptions } from '../../test-utils/mocks/themeMock';
import { FilterDashboardSchema } from '@/features/validations/FilterDashboard';

vi.mock('@/services/get-dashboard', () => ({ GetDashboard: vi.fn() }));
vi.mock('@/services/Cronoanalysis/get-centers', () => ({ GetCentersInCrono: vi.fn() }));
import { GetDashboard } from '@/services/get-dashboard';
import { GetCentersInCrono } from '@/services/Cronoanalysis/get-centers';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'pt-BR' },
  }),
}));

describe('FilterDashboard Component', () => {
  const testTheme = createTheme(themeOptions);
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: Infinity } },
  });

  const schema = yup.object({
    center: yup.number().required(),
    startDate: yup.string().required(),
    endDate: yup.string().required(),
  });

  const TestWrapper = ({
    children,
    defaultValues = {},
  }: {
    children: React.ReactNode;
    defaultValues?: any;
  }) => {
    const methods = useForm<FilterDashboardSchema>({
      defaultValues,
      resolver: yupResolver(schema),
    });
    return (
      <QueryClientProvider client={queryClient}>
        <FormProvider {...methods}>
          <MuiThemeProvider theme={testTheme}>
            <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
          </MuiThemeProvider>
        </FormProvider>
      </QueryClientProvider>
    );
  };

  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
  });

  it('deve buscar dados na montagem e novamente ao ser enviado pelo usuário', async () => {
    const user = userEvent.setup();
    const onSearchMock = vi.fn();

    const mockDashboardData = { success: true, data: 'dados do dashboard' };
    const mockCentersData = {
      data: [{ cenId: 123, cenName: 'Centro de Teste' }],
      pages: 1,
      page: 0,
    };
    vi.mocked(GetDashboard).mockResolvedValue(mockDashboardData as any);
    vi.mocked(GetCentersInCrono).mockResolvedValue(mockCentersData as any);

    const initialValues = {
      center: 1,
      startDate: '2025-08-01',
      endDate: '2025-08-28',
    };

    render(<FilterDashboard onSearch={onSearchMock} />, {
      wrapper: (props) => <TestWrapper {...props} defaultValues={initialValues} />,
    });

    await waitFor(() => {
      expect(GetDashboard).toHaveBeenCalledTimes(1);
    });
    expect(GetDashboard).toHaveBeenCalledWith({
      CenId: initialValues.center,
      DateStart: initialValues.startDate,
      DateEnd: initialValues.endDate,
    });
    expect(onSearchMock).toHaveBeenCalledTimes(1);

    const centerAutocomplete = screen.getByLabelText('reports.filter.center');
    await user.click(centerAutocomplete);
    const centerOption = await screen.findByRole('option', { name: 'Centro de Teste' });
    await user.click(centerOption);

    const searchButton = screen.getByTestId('search-button');
    await user.click(searchButton);

    await waitFor(() => {
      expect(GetDashboard).toHaveBeenCalledTimes(2);
    });
    expect(GetDashboard).toHaveBeenLastCalledWith({
      CenId: 123,
      DateStart: initialValues.startDate,
      DateEnd: initialValues.endDate,
    });
    expect(onSearchMock).toHaveBeenCalledTimes(2);
  });
});

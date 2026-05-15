import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useForm, FormProvider, useFormContext } from 'react-hook-form';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { yupResolver } from '@hookform/resolvers/yup';

import { ReportFilter } from './index';
import { themeOptions } from '../../test-utils/mocks/themeMock';

import { filterSchema, FilterSchema } from '@/features/validations/ReportFilter';

vi.mock('@/services/get-reports-by-bu', () => ({ GetReportsByBu: vi.fn() }));
vi.mock('@/services/Cronoanalysis/get-centers', () => ({ GetCentersInCrono: vi.fn() }));
vi.mock('@/services/Cronoanalysis/get-bus', () => ({ GetBusInCrono: vi.fn() }));

import { GetReportsByBu } from '@/services/get-reports-by-bu';
import { GetCentersInCrono } from '@/services/Cronoanalysis/get-centers';
import { GetBusInCrono } from '@/services/Cronoanalysis/get-bus';

vi.mock('../UI/RangeFilter', () => ({
  DateRangePicker: () => <div data-testid="date-range-picker-mock" />,
}));
vi.mock('../UI/Autocomplete', () => ({
  SelectAutocomplete: ({ controlName, label }: any) => {
    const { register } = useFormContext();
    return (
      <select aria-label={label} {...register(controlName)}>
        <option value="123">Opção Mock</option>
      </select>
    );
  },
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key, i18n: { language: 'pt-BR' } }),
}));

describe('ReportFilter Component', () => {
  const testTheme = createTheme(themeOptions);
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

  const TestWrapper = ({
    children,
    defaultValues = {},
  }: {
    children: React.ReactNode;
    defaultValues?: any;
  }) => {
    const methods = useForm<FilterSchema>({ defaultValues, resolver: yupResolver(filterSchema) });
    return (
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <FormProvider {...methods}>
            <MuiThemeProvider theme={testTheme}>
              <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
            </MuiThemeProvider>
          </FormProvider>
        </QueryClientProvider>
      </MemoryRouter>
    );
  };

  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
  });

   it('deve chamar a API correta ao submeter o filtro', async () => {
     const user = userEvent.setup();
     const onSearchMock = vi.fn();

     const mockReportData = { data: { id: 1, name: 'Report BU' } };
     vi.mocked(GetReportsByBu).mockResolvedValue(mockReportData as any);
     vi.mocked(GetCentersInCrono).mockResolvedValue({ data: [], pages: 1, page: 0 } as any);
     vi.mocked(GetBusInCrono).mockResolvedValue({ data: [], pages: 1, page: 0 } as any);

     const initialValues = {
       type: 'crono-bu',
       center: 456,
       startDate: '2025-01-01',
       endDate: '2025-01-31',
       buCrono: 123,
     };

     render(<ReportFilter onSearch={onSearchMock} />, {
       wrapper: (props) => <TestWrapper {...props} defaultValues={initialValues} />,
     });

     await waitFor(() => {
     });
     vi.clearAllMocks();

     const searchButton = screen.getByTestId('search-button');
     expect(searchButton).not.toBeDisabled();
     await user.click(searchButton);

     await waitFor(() => {
       expect(GetReportsByBu).toHaveBeenCalledTimes(1);
     });

     expect(GetReportsByBu).toHaveBeenCalledWith(
       expect.objectContaining({
         BusId: initialValues.buCrono,
         CenId: initialValues.center,
       })
     );

     expect(onSearchMock).toHaveBeenCalledWith(mockReportData, expect.any(Object));
   });
});

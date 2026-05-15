import { render, screen } from '@testing-library/react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { StudyValidation } from './index';
import { themeOptions } from '@/test-utils/mocks/themeMock';

vi.mock('@/features/StudyValidation/components/Study/components/RequestData', () => ({
  StudyValidationRequestData: () => <div data-testid="request-data-mock" />,
}));
vi.mock('./CollectSummary', () => ({
  // Assumindo caminho relativo
  StudyValidationCollectSummary: () => <div data-testid="collect-summary-mock" />,
}));
vi.mock('@/features/StudyValidation/components/Study/components/Charts', () => ({
  StudyValidationCharts: () => <div data-testid="charts-mock" />,
}));

describe('StudyValidation Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it('deve renderizar apenas o componente de dados da requisição quando isLoading for true', () => {
    render(<StudyValidation isLoading={true} />, { wrapper: TestWrapper });

    expect(screen.getByTestId('request-data-mock')).toBeInTheDocument();

    expect(screen.queryByTestId('collect-summary-mock')).toBeNull();
    expect(screen.queryByTestId('charts-mock')).toBeNull();
  });

  it('deve renderizar todos os componentes filhos quando isLoading for false', () => {
    render(<StudyValidation isLoading={false} />, { wrapper: TestWrapper });

    expect(screen.getByTestId('request-data-mock')).toBeInTheDocument();
    expect(screen.getByTestId('collect-summary-mock')).toBeInTheDocument();
    expect(screen.getByTestId('charts-mock')).toBeInTheDocument();
  });
});

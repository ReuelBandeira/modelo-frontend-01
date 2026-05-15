
import { render, screen } from '@testing-library/react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { SummaryCard } from './index';
import { themeOptions } from '../../test-utils/mocks/themeMock';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: {
      language: 'pt-BR',
    },
  }),
}));

describe('SummaryCard Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  const mockProps = {
    support: 1,
    monitor: 2,
    lineFiller: 3,
    areaKit: 4,
    totalLineHc: 5,
    uph: 123.45,
    upph: 6,
    amountHc: 7,
    bottleneck: 8.916,
    dataWorkBottleneck: '09',
    dataAmountWorkstations: 8,
    dataTotalTime: 9.876,
    lob: 0.855,
  };

   it('deve renderizar os dados formatados com VÍRGULA para o modo "modal"', () => {
     render(<SummaryCard stdTime={20} {...mockProps} mode="modal" />, { wrapper: TestWrapper });

     expect(screen.getByText('123')).toBeInTheDocument();
     expect(screen.getByText('9,88')).toBeInTheDocument();
     expect(screen.getByText('8,92')).toBeInTheDocument();

     expect(screen.getByText('P009')).toBeInTheDocument();

     expect(screen.getByText('86%')).toBeInTheDocument();
   });

  it('deve renderizar os dados formatados com PONTO para o modo "page"', () => {
    render(<SummaryCard stdTime={20} {...mockProps} mode="page" />, { wrapper: TestWrapper });

    expect(screen.getByText('123')).toBeInTheDocument();
    expect(screen.getByText('9.88')).toBeInTheDocument();
    expect(screen.getByText('8.92')).toBeInTheDocument();

    expect(screen.getByText('P009')).toBeInTheDocument();

    expect(screen.getByText('86%')).toBeInTheDocument();
    expect(screen.getByText('collect.modal.summaryModal.cards.support')).toBeInTheDocument();
  });

  it('deve formatar o ID do bottleneck com P (sem zero à esquerda) para valores maiores que 9', () => {
    render(<SummaryCard stdTime={20} {...mockProps} dataWorkBottleneck="10" mode="modal" />, {
      wrapper: TestWrapper,
    });

    expect(screen.getByText('P10')).toBeInTheDocument();
  });
});

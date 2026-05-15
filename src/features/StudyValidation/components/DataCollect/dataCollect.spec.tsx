import { render, screen, within } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { MemoryRouter } from 'react-router-dom';

import { DataCollect } from './index';
import { themeOptions } from '@/test-utils/mocks/themeMock';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'pt-BR' },
  }),
}));
const mockNavigate = vi.fn();
vi.mock('@/hooks/useSafeNavigate', () => ({
  useSafeNavigate: () => mockNavigate,
}));

vi.mock('@/components/UI/Card', () => ({
  Card: ({ children, title }: { children: React.ReactNode; title: string }) => (
    <div data-testid="card-mock">
      <h2>{title}</h2>
      {children}
    </div>
  ),
}));
vi.mock('@/components/UI/Accordion', () => ({
  Accordion: ({
    children,
    codTitle,
    title,
  }: {
    children: React.ReactNode;
    codTitle: string;
    title: string;
  }) => (
    <div data-testid="accordion-mock">
      <h3>
        {codTitle} - {title}
      </h3>
      {children}
    </div>
  ),
}));
vi.mock('@/components/UI/Table', () => ({
  Table: ({ data }: { data: any[][] }) => (
    <div data-testid="table-mock">
      <span>{data[0][0].children}</span>
    </div>
  ),
}));
vi.mock('@/components/Resume', () => ({
  Resume: ({ text, value }: { text: string; value: any }) => (
    <div data-testid="resume-mock">
      <span>{text}</span>
      <span>{value.toString()}</span>
    </div>
  ),
}));
vi.mock('@/components/Subtitles', () => ({
  Subtitles: ({ title }: { title: string }) => <div data-testid="subtitles-mock">{title}</div>,
}));
vi.mock('./chart', () => ({
  DispersionChart: () => <div data-testid="dispersion-chart-mock" />,
}));
vi.mock('@/utils/CalcDisposalMedia', () => ({
  CalcDisposalMedia: () => ({ min: 0, max: 100 }),
}));

vi.mock('@/components/UI/Table', () => ({
  Table: ({ headers, data }: { headers: any[]; data: any[][] }) => {
    const testId = headers?.[0]?.children ?? 'unknown';
    return (
      <div data-testid={`table-mock-${testId}`}>
        <span>{data?.[0]?.[0]?.children}</span>
      </div>
    );
  },
}));

describe('DataCollect Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter>
      <ThemeProvider theme={testTheme}>
        <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
      </ThemeProvider>
    </MemoryRouter>
  );

  const mockDataCollect = {
    cronStudyConducted: 'Production',
    shift: { shiName: 'Turno A' },
    cronStudyReview: 'R1',
    cronId: 101,
    workInstructions: [
      {
        workId: 1,
        workAcronym: 'P01',
        workName: 'Posto de Trabalho 1',
        workOperatorRegistration: '12345',
        workOperatorName: 'Operador Teste',
        workMaximum: 5.5,
        workMinimum: 1.1,
        workAmplitude: 4.4,
        workDesvPad: 0.5,
        workAverage: 3.3,
        workDescription: 'Observação do posto',
        samples: [{ samValue: 2 }, { samValue: 3 }, { samValue: 4 }],
        workHcLine: '10',
        workFrequency: '1/1',
        workEfficiency: 85,
        workEs: 1.15,
        workYield: '95',
        workYs: 1.25,
        workNormalizedTime: 4.12,
        workUph: 150,
        workStandardTime: 4.5,
        workFrequencyProduct: '1',
      },
    ],
  };

  it('deve renderizar os dados gerais e os detalhes do posto de trabalho corretamente', () => {
    render(<DataCollect dataCollect={mockDataCollect as any} isLoading={false} />, {
      wrapper: TestWrapper,
    });

    const generalDataTableId = 'collect.cards.dataCollect.studyOver';
    const generalDataTable = screen.getByTestId(`table-mock-${generalDataTableId}`);

    expect(generalDataTable).toBeInTheDocument();

    expect(
      within(generalDataTable).getByText(/collect.cards.dataCollect.Production/i)
    ).toBeInTheDocument();

    const accordion = screen.getByTestId('accordion-mock');
    expect(accordion).toBeInTheDocument();

    const operatorTableId = 'collect.cards.workstation.registration';
    const operatorTable = within(accordion).getByTestId(`table-mock-${operatorTableId}`);
    expect(within(operatorTable).getByText('12345')).toBeInTheDocument();
  });

  it('não deve renderizar os detalhes dos postos quando isLoading for true', () => {
    render(<DataCollect dataCollect={mockDataCollect as any} isLoading={true} />, {
      wrapper: TestWrapper,
    });

    const generalDataTableId = 'collect.cards.dataCollect.studyOver';
    expect(screen.getByTestId(`table-mock-${generalDataTableId}`)).toBeInTheDocument();

    expect(screen.queryByTestId('accordion-mock')).toBeNull();
  });
});

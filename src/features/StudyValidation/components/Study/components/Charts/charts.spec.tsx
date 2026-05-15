import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { StudyValidationCharts } from './index';
import { themeOptions } from '@/test-utils/mocks/themeMock';

vi.mock('@/components/Charts/ComposedLineBarChart', () => ({
  ComposedLineBarChart: (props: any) => (
    <div data-testid="composed-line-bar-chart-mock">
      {props.data.map((item: any, index: number) => (
        <button key={index} onClick={() => props.onBarClick(index)}>
          {item.workName}
        </button>
      ))}
    </div>
  ),
}));

vi.mock('@/components/Charts/ComposedLinesChart', () => ({
  ComposedLinesChart: () => <div data-testid="composed-lines-chart-mock" />,
}));

vi.mock('@/components/Charts/ComposedPositiveAndNegativeBarChartDeviationWithLine', () => ({
  ComposedPositiveAndNegativeBarChartDeviationWithLine: () => (
    <div data-testid="deviation-with-line-chart-mock" />
  ),
}));

vi.mock('@/components/Charts/ComposedPositiveAndNegativeBarChartDeviation', () => ({
  ComposedPositiveAndNegativeBarChartDeviation: () => <div data-testid="deviation-chart-mock" />,
}));

vi.mock('@/components/Charts/ComposedStackedBarChart', () => ({
  ComposedStackedBarChart: () => <div data-testid="stacked-bar-chart-mock" />,
}));

vi.mock('@/components/Charts/ComposedBGOBarChart', () => ({
  ComposedBGOBarChart: () => <div data-testid="bgo-bar-chart-mock" />,
}));

vi.mock('../StationData', () => ({
  StationData: ({ dataPost }: any) => (
    <div data-testid="station-data-mock">{dataPost.workName}</div>
  ),
}));

vi.mock('@/components/Charts/ComposedYamazumiBarChart', () => ({
  YamazumiBarChart: () => <div data-testid="yamazumi-bar-chart-mock" />,
}));

vi.mock('@/components/Charts/ComposedYamazumiPieChart', () => ({
  YamazumiPie: () => <div data-testid="yamazumi-pie-chart-mock" />,
}));

vi.mock('@tanstack/react-query', async () => {
  const actual = await vi.importActual<any>('@tanstack/react-query');

  return {
    ...actual,
    useQuery: ({ queryKey }: any) => {
      // GBO
      if (queryKey[0] === 'gbo') {
        return {
          data: [
            { workId: 1, isAvnav: false },
            { workId: 2, isAvnav: true },
          ],
        };
      }

      // Yamazumi
      if (queryKey[0] === 'yamazumi') {
        return {
          data: [
            {
              barChart: {
                cronId: 101,
                workId: 1,
                avnavOperations: [],
                isBottleneck: false,
                totalTime: 10,
              },
              pieChart: {
                av: null,
                nav: null,
                waste: null,
              },
            },
            {
              barChart: {
                cronId: 101,
                workId: 2,
                avnavOperations: [],
                isBottleneck: true,
                totalTime: 20,
              },
              pieChart: {
                av: 40,
                nav: 30,
                waste: 30,
              },
            },
          ],
        };
      }

      return { data: undefined };
    },
  };
});

const mockNavigate = vi.fn();
vi.mock('@/hooks/useSafeNavigate', () => ({
  useSafeNavigate: () => mockNavigate,
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe('StudyValidationCharts Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter>
      <ThemeProvider theme={testTheme}>
        <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
      </ThemeProvider>
    </MemoryRouter>
  );

  const mockData = {
    cronoanalysisRequestDto: {
      cronStatus: 3,
      cronId: 101,
      workInstructions: [
        { workId: 1, workName: 'Posto A', workAcronym: 'P01', workStandardTime: 10 },
        { workId: 2, workName: 'Posto B', workAcronym: 'P02', workStandardTime: 20 },
      ],
    },
    dataBottleneck: 20,
    listAmplitudes: [],
    listDesvPads: [],
    listStandardTime: [
      { uv: 10, pv: 15, amt: 20 },
      { uv: 20, pv: 25, amt: 30 },
    ],
    listInefficiency: [
      {
        workId: 2,
        workName: 'Posto B',
        inefficiency: 12,
      },
    ],
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve renderizar todos os gráficos e o detalhe do posto bottleneck por padrão', () => {
    render(<StudyValidationCharts data={mockData as any} />, {
      wrapper: TestWrapper,
    });

    expect(screen.getByTestId('composed-line-bar-chart-mock')).toBeInTheDocument();
    expect(screen.getByTestId('composed-lines-chart-mock')).toBeInTheDocument();
    expect(screen.getByTestId('deviation-with-line-chart-mock')).toBeInTheDocument();
    expect(screen.getByTestId('deviation-chart-mock')).toBeInTheDocument();
    expect(screen.getByTestId('stacked-bar-chart-mock')).toBeInTheDocument();
    expect(screen.getByTestId('bgo-bar-chart-mock')).toBeInTheDocument();
    expect(screen.getByTestId('yamazumi-bar-chart-mock')).toBeInTheDocument();

    const stationData = screen.getByTestId('station-data-mock');
    expect(stationData).toBeInTheDocument();
    expect(stationData).toHaveTextContent('Posto B');
  });

  it('deve atualizar o detalhe do posto ao clicar em uma barra de outro posto no gráfico', async () => {
    const user = userEvent.setup();

    render(<StudyValidationCharts data={mockData as any} />, {
      wrapper: TestWrapper,
    });

    const stationData = screen.getByTestId('station-data-mock');
    expect(stationData).toHaveTextContent('Posto B');

    const postoAButton = screen.getByRole('button', { name: 'Posto A' });
    await user.click(postoAButton);

    expect(screen.getByTestId('station-data-mock')).toHaveTextContent('Posto A');
  });
});

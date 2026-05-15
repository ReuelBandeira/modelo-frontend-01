import { render, screen, within } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { ChartAnalysisAvNav } from './index';
import { themeOptions } from '@/test-utils/mocks/themeMock';
import { GraphicsEnum } from '@/features/StudyValidation/enums/headers';

vi.mock('@/components/UI/Card', () => ({
  Card: ({ children, title }: { children: React.ReactNode; title: string }) => (
    <div data-testid={`card-mock-${title}`}>
      <h2>{title}</h2>
      {children}
    </div>
  ),
}));
vi.mock('@/components/Charts/ComposedLineBarChart', () => ({
  ComposedLineBarChart: () => <div data-testid="composed-chart-mock" />,
}));
vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe('ChartAnalysisAvNav Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <ThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </ThemeProvider>
  );

  it('não deve renderizar nada quando a prop "data" não for fornecida', () => {
    const { container } = render(<ChartAnalysisAvNav data={undefined} />, { wrapper: TestWrapper });

    expect(container.firstChild).toBeNull();
  });

  it('deve renderizar o Card e o Gráfico quando a prop "data" for fornecida', () => {
    const mockData = {
      listStandardTime: [{ uv: 10 }],
      cronoanalysisRequestDto: {
        workInstructions: [{ workName: 'Posto A' }],
      },
    };

    render(<ChartAnalysisAvNav data={mockData as any} />, { wrapper: TestWrapper });

    expect(screen.getByRole('heading', { name: GraphicsEnum.Title })).toBeInTheDocument();

    const card = screen.getByTestId(`card-mock-${GraphicsEnum.Title}`);
    expect(within(card).getByTestId('composed-chart-mock')).toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { Caption } from './index';
import { themeOptions } from '../../../../../../test-utils/mocks/themeMock';

vi.mock('@assets/icons/arrowDownLOB.svg', () => ({ default: 'arrow-down.svg' }));
vi.mock('@assets/icons/arrowUpLOB.svg', () => ({ default: 'arrow-up.svg' }));

vi.mock('@/assets/icons/squareLOB', () => ({
  SquareLOB: ({ $type }: { $type: string }) => <div data-testid={`square-lob-${$type}`} />,
}));

describe('Caption Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it('deve renderizar todos os itens da legenda com seus ícones e textos correspondentes', () => {
    render(<Caption />, { wrapper: TestWrapper });

    expect(screen.getByText('Legenda:')).toBeInTheDocument();

    const images = screen.getAllByRole('img');
    expect(images[0]).toHaveAttribute('src', 'arrow-up.svg');
    expect(screen.getByText('Acima de 85%')).toBeInTheDocument();

    expect(screen.getByTestId('square-lob-yellow')).toBeInTheDocument();
    expect(screen.getByText('Abaixo de 85%')).toBeInTheDocument();

    expect(images[1]).toHaveAttribute('src', 'arrow-down.svg');
    expect(screen.getByText('Abaixo de 75%')).toBeInTheDocument();

    expect(screen.getByTestId('square-lob-gray')).toBeInTheDocument();
    expect(screen.getByText('N/A')).toBeInTheDocument();
  });
});

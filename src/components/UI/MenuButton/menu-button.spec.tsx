import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MenuButton } from '.';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { createThemeMode } from '@/styles/theme';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

vi.mock('@/hooks/useSafeNavigate', () => ({
  useSafeNavigate: () => vi.fn(),
}));

vi.mock('@/assets/icons/menu/dashboard', () => ({
  DashboardIcon: () => <div data-testid="dashboard-icon" />,
}));

vi.mock('@/assets/icons/menu/cronoanalysis', () => ({
  CronoanalysisIcon: () => <div data-testid="cronoanalysis-icon" />,
}));

vi.mock('@/assets/icons/menu/registers', () => ({
  RegistersIcon: () => <div data-testid="registers-icon" />,
}));

vi.mock('@/assets/icons/menu/reports', () => ({
  ReportsIcon: () => <div data-testid="reports-icon" />,
}));

vi.mock('@mui/icons-material/ExpandMore', () => ({
  default: () => <div>ExpandMore</div>,
}));

function TestWrapper({ children }: { children: React.ReactNode }) {
  const theme = createThemeMode('light');

  return (
    <MemoryRouter>
      <MuiThemeProvider theme={theme}>
        <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
      </MuiThemeProvider>
    </MemoryRouter>
  );
}

describe('MenuButton Component', () => {
  const simpleProps = {
    type: 'simple' as const,
    title: 'Dashboard',
    iconName: 'dashboard' as const,
    path: '/dashboard',
    isOpen: true,
  };

  const accordionProps = {
    type: 'accordion' as const,
    title: 'Reports',
    iconName: 'reports' as const,
    items: [
      { title: 'Report 1', path: '/reports/1' },
      { title: 'Report 2', path: '/reports/2' },
    ],
    isOpen: true,
  };

  it('renderiza menu simples', () => {
    render(
      <TestWrapper>
        <MenuButton {...simpleProps} />
      </TestWrapper>
    );

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByTestId('dashboard-icon')).toBeInTheDocument();
  });

  it('renderiza menu accordion', () => {
    render(
      <TestWrapper>
        <MenuButton {...accordionProps} />
      </TestWrapper>
    );

    expect(screen.getByTestId('reports-icon')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('exibe itens do accordion quando aberto', () => {
    render(
      <TestWrapper>
        <MenuButton {...accordionProps} />
      </TestWrapper>
    );

    expect(screen.getByText('Report 1')).toBeInTheDocument();
    expect(screen.getByText('Report 2')).toBeInTheDocument();
  });

  it('não exibe itens do accordion quando fechado', () => {
    render(
      <TestWrapper>
        <MenuButton {...accordionProps} isOpen={false} />
      </TestWrapper>
    );

    expect(screen.queryByText('Report 1')).not.toBeInTheDocument();
    expect(screen.queryByText('Report 2')).not.toBeInTheDocument();
  });

  it('renderiza diferentes ícones', () => {
    const { rerender } = render(
      <TestWrapper>
        <MenuButton {...simpleProps} iconName="cronoanalysis" />
      </TestWrapper>
    );

    expect(screen.getByTestId('cronoanalysis-icon')).toBeInTheDocument();

    rerender(
      <TestWrapper>
        <MenuButton {...simpleProps} iconName="registers" />
      </TestWrapper>
    );

    expect(screen.getByTestId('registers-icon')).toBeInTheDocument();
  });

  it('clica no botão simples sem erro', () => {
    render(
      <TestWrapper>
        <MenuButton {...simpleProps} />
      </TestWrapper>
    );

    const button = screen.getByRole('button');
    expect(() => fireEvent.click(button)).not.toThrow();
  });

  it('clica no accordion sem erro', () => {
    render(
      <TestWrapper>
        <MenuButton {...accordionProps} />
      </TestWrapper>
    );

    const accordionButton = document.querySelector('.MuiAccordionSummary-root');
    expect(accordionButton).toBeInTheDocument();
    expect(() => fireEvent.click(accordionButton!)).not.toThrow();
  });
});

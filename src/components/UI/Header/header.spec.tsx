import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { ThemeProvider as MuiThemeProvider, Theme } from '@mui/material/styles';
import { vi } from 'vitest';
import { Header } from './';

const themeMock = {
  palette: {
    initial: {
      breadcrumbDesabled: '#757575',
      breadcrumbActive: '#0050DC',
    },
    titles: {
      title01: '#757575',
    },
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
  },
} as unknown as Theme;

describe('Header', () => {
  const mockOnClick = vi.fn();

  const breadcrumbs = [
    { type: 'nav' as const, title: 'Home', href: '/', onClick: mockOnClick },
    { type: 'current' as const, title: 'Dashboard' },
  ];

  const renderWithProviders = (ui: React.ReactElement) => {
    return render(
      <StyledThemeProvider theme={themeMock}>
        <MuiThemeProvider theme={themeMock}>
          <BrowserRouter>{ui}</BrowserRouter>
        </MuiThemeProvider>
      </StyledThemeProvider>
    );
  };

  it('deve renderizar os breadcrumbs e o título corretamente', () => {
    renderWithProviders(
      <Header title="Página Inicial" breadcrumbs={breadcrumbs} actions={<button>Botão</button>} />
    );

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Página Inicial')).toBeInTheDocument();
    expect(screen.getByText('Botão')).toBeInTheDocument();
  });

  it('deve chamar onClick do breadcrumb nav ao clicar', () => {
    renderWithProviders(<Header title="Título" breadcrumbs={breadcrumbs} />);
    const navLink = screen.getByText('Home');
    fireEvent.click(navLink);
    expect(mockOnClick).toHaveBeenCalled();
  });
});

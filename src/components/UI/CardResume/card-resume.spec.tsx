import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CardResume } from '.';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { createThemeMode } from '@/styles/theme';

const ThemeWrapper = ({ children }: { children: React.ReactNode }) => {
  const theme = createThemeMode('light');
  return (
    <MuiThemeProvider theme={theme}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );
};

describe('CardResume', () => {
  it('deve renderizar o título e o valor (number)', () => {
    render(<CardResume title="Total" value={1234} />, { wrapper: ThemeWrapper });

    expect(screen.getByText('Total')).toBeInTheDocument();
    expect(screen.getByText('1234')).toBeInTheDocument();
  });

  it('deve renderizar o valor como string', () => {
    render(<CardResume title="Total" value="R$ 500,00" />, {
      wrapper: ThemeWrapper,
    });

    expect(screen.getByText('R$ 500,00')).toBeInTheDocument();
  });

  it('deve renderizar o texto do rodapé se fornecido', () => {
    render(<CardResume title="Ganhos" value={500} textFooter="Atualizado ontem" />, {
      wrapper: ThemeWrapper,
    });

    expect(screen.getByText('Atualizado ontem')).toBeInTheDocument();
  });

  it('não deve renderizar o rodapé se não for fornecido', () => {
    render(<CardResume title="Ganhos" value={500} />, {
      wrapper: ThemeWrapper,
    });

    expect(screen.queryByTestId('footer')).not.toBeInTheDocument();
  });

  it('deve renderizar rodapé com ReactNode', () => {
    render(
      <CardResume
        title="Ganhos"
        value={500}
        textFooter={<span data-testid="footer">Rodapé customizado</span>}
      />,
      { wrapper: ThemeWrapper }
    );

    expect(screen.getByTestId('footer')).toBeInTheDocument();
    expect(screen.getByText('Rodapé customizado')).toBeInTheDocument();
  });
});

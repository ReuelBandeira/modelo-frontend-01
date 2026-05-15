import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Card } from '.';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { createThemeMode } from '@/styles/theme';
import { vi } from 'vitest';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

const ThemeWrapper = ({ children }: { children: React.ReactNode }) => {
  const theme = createThemeMode('light');
  return (
    <MuiThemeProvider theme={theme}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );
};

describe('Card', () => {
  it('deve renderizar título e conteúdo', () => {
    render(<Card title="Título Principal">Conteúdo do Card</Card>, { wrapper: ThemeWrapper });

    expect(screen.getByText('Título Principal')).toBeInTheDocument();
    expect(screen.getByText('Conteúdo do Card')).toBeInTheDocument();
  });

  it('deve renderizar descrição e segundo título', () => {
    render(
      <Card title="Título Principal" secondTitle="Subtítulo" description="Descrição do Card">
        Conteúdo
      </Card>,
      { wrapper: ThemeWrapper }
    );

    expect(screen.getByText('Título Principal')).toBeInTheDocument();
    expect(screen.getByText('Subtítulo')).toBeInTheDocument();
    expect(screen.getByText('Descrição do Card')).toBeInTheDocument();
  });

  it('deve alternar visibilidade ao clicar no cabeçalho quando accordion=true', () => {
    render(
      <Card title="Título" accordion defaultOpen={false}>
        Conteúdo do Accordion
      </Card>,
      { wrapper: ThemeWrapper }
    );

    expect(screen.queryByText('Conteúdo do Accordion')).not.toBeVisible();

    const header = screen.getByText('Título').closest('div');
    fireEvent.click(header!);

    expect(screen.getByText('Conteúdo do Accordion')).toBeVisible();
  });

  it('deve manter conteúdo se accordion=false', () => {
    render(
      <Card title="Título" accordion={false}>
        Conteúdo fixo
      </Card>,
      { wrapper: ThemeWrapper }
    );

    expect(screen.getByText('Conteúdo fixo')).toBeVisible();
  });

  it('deve renderizar sem título', () => {
    render(<Card>Apenas conteúdo</Card>, { wrapper: ThemeWrapper });

    expect(screen.getByText('Apenas conteúdo')).toBeInTheDocument();
  });
});

import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Button } from '.';
import { ThemeProvider } from '@mui/material/styles';
import { createThemeMode } from '@/styles/theme';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const theme = createThemeMode('light');
  return (
    <ThemeProvider theme={theme}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </ThemeProvider>
  );
};

describe('Button', () => {
  it('deve renderizar botão do tipo "simple" com children', () => {
    render(<Button buttonType="simple">Clique</Button>, { wrapper: Wrapper });

    const button = screen.getByRole('button', { name: 'Clique' });
    expect(button).toBeInTheDocument();
  });

  it('deve renderizar com variante de cor "error"', () => {
    render(
      <Button buttonType="simple" variantColor="error">
        Erro
      </Button>,
      { wrapper: Wrapper }
    );

    const button = screen.getByRole('button', { name: 'Erro' });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Erro');
  });

  it('deve renderizar com variante de cor "success"', () => {
    render(
      <Button buttonType="simple" variantColor="success">
        Sucesso
      </Button>,
      { wrapper: Wrapper }
    );

    const button = screen.getByRole('button', { name: 'Sucesso' });
    expect(button).toBeInTheDocument();
  });

  it('deve renderizar botão do tipo "square" inativo', () => {
    render(
      <Button buttonType="square" isActive={false}>
        Square
      </Button>,
      { wrapper: Wrapper }
    );

    const button = screen.getByRole('button', { name: 'Square' });
    expect(button).toBeInTheDocument();
  });

  it('deve renderizar botão do tipo "square" ativo', () => {
    render(
      <Button buttonType="square" isActive>
        Ativo
      </Button>,
      { wrapper: Wrapper }
    );

    const button = screen.getByRole('button', { name: 'Ativo' });
    expect(button).toBeInTheDocument();
  });

  it('deve renderizar botão do tipo "circle"', () => {
    render(<Button buttonType="circle">Circular</Button>, { wrapper: Wrapper });

    const button = screen.getByRole('button', { name: 'Circular' });
    expect(button).toBeInTheDocument();
  });

  it('deve disparar evento de clique', () => {
    const onClick = vi.fn();

    render(
      <Button buttonType="simple" onClick={onClick}>
        Clique
      </Button>,
      { wrapper: Wrapper }
    );

    const button = screen.getByRole('button', { name: 'Clique' });
    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('deve aplicar render padrão como "simple" quando nenhum tipo é informado', () => {
    render(<Button>Default</Button>, { wrapper: Wrapper });

    const button = screen.getByRole('button', { name: 'Default' });
    expect(button).toBeInTheDocument();
  });
});

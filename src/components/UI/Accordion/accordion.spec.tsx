import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Accordion } from '.';
import { renderWithTheme } from '@/test-utils/render-with-theme';

describe('Accordion', () => {
  const onChangeMock = vi.fn();

  const baseProps = {
    codTitle: 'ACR123',
    title: 'Título de Teste',
    children: <p>Conteúdo interno</p>,
    expanded: false,
    onChange: onChangeMock,
  };

  beforeEach(() => {
    onChangeMock.mockClear();
  });

  it('deve renderizar o código e o título', () => {
    renderWithTheme(<Accordion {...baseProps} />);
    expect(screen.getByText('ACR123')).toBeInTheDocument();
    expect(screen.getByText('Título de Teste')).toBeInTheDocument();
  });

  it('não deve renderizar o conteúdo se não estiver expandido e shouldLazyRender for true', () => {
    renderWithTheme(<Accordion {...baseProps} shouldLazyRender />);
    expect(screen.queryByText('Conteúdo interno')).not.toBeInTheDocument();
  });

  it('deve renderizar o conteúdo se expanded for true mesmo com shouldLazyRender', () => {
    renderWithTheme(<Accordion {...baseProps} expanded shouldLazyRender />);
    expect(screen.getByText('Conteúdo interno')).toBeInTheDocument();
  });

  it('deve sempre renderizar o conteúdo se shouldLazyRender não for definido', () => {
    renderWithTheme(<Accordion {...baseProps} />);
    expect(screen.getByText('Conteúdo interno')).toBeInTheDocument();
  });

  it('deve chamar onChange ao clicar no resumo do Accordion', async () => {
    renderWithTheme(<Accordion {...baseProps} />);
    const summaryButton = screen.getByRole('button'); // O resumo é um button por padrão
    await userEvent.click(summaryButton);
    expect(onChangeMock).toHaveBeenCalledTimes(1);
    expect(onChangeMock).toHaveBeenCalledWith(true); // simula expansão
  });

  it('deve renderizar os ícones opcionais quando fornecidos', () => {
    const SecondIcon = () => <span data-testid="second-icon">Icone2</span>;
    const ThirdIcon = () => <span data-testid="third-icon">Icone3</span>;

    renderWithTheme(
      <Accordion {...baseProps} secondIcon={<SecondIcon />} thirdIcon={<ThirdIcon />} />
    );

    expect(screen.getByTestId('second-icon')).toBeInTheDocument();
    expect(screen.getByTestId('third-icon')).toBeInTheDocument();
  });
});

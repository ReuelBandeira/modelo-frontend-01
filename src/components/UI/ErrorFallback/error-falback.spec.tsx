import { render, screen, fireEvent } from '@testing-library/react';
import ErrorFallback from '.';
import { vi } from 'vitest';

const mockNavigate = vi.fn();

vi.mock('@/hooks/useSafeNavigate', () => ({
  useSafeNavigate: () => mockNavigate,
}));

describe('ErrorFallback', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('deve renderizar as mensagens de erro corretamente', () => {
    render(<ErrorFallback />);
    
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('404');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Oops! Página não encontrada.');
    expect(screen.getByText('Parece que você se perdeu. Vamos te ajudar a voltar para a página inicial.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Voltar para Home/i })).toBeInTheDocument();
  });

  it('deve chamar navigate para "/" ao clicar no botão', () => {
    render(<ErrorFallback />);
    
    const button = screen.getByRole('button', { name: /Voltar para Home/i });
    fireEvent.click(button);
    
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });
});

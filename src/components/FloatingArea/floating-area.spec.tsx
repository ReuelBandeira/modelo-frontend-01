import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { FloatingArea } from './index';

describe('FloatingArea Component', () => {
  it('deve renderizar corretamente os componentes filhos passados para ele', () => {
    const childText = 'Conteúdo Flutuante';
    const childTestId = 'meu-conteudo-filho';

    render(
      <FloatingArea>
        <div data-testid={childTestId}>{childText}</div>
      </FloatingArea>
    );

    const childElement = screen.getByTestId(childTestId);

    expect(childElement).toBeInTheDocument();
    expect(childElement).toHaveTextContent(childText);
  });

  it('deve renderizar múltiplos filhos corretamente', () => {
    const childText1 = 'Item 1';
    const childText2 = 'Item 2';

    render(
      <FloatingArea>
        <button>{childText1}</button>
        <p>{childText2}</p>
      </FloatingArea>
    );

    expect(screen.getByRole('button', { name: childText1 })).toBeInTheDocument();
    expect(screen.getByText(childText2)).toBeInTheDocument();
  });
});

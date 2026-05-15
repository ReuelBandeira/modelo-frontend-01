import { breakIntoParagraphs } from '../breakParagraphs';

describe('breakIntoParagraphs', () => {
  it('deve quebrar texto em parágrafos corretamente', () => {
    const text = `Primeiro parágrafo.

Segundo parágrafo com
quebra de linha simples.

Terceiro parágrafo.`;

    const result = breakIntoParagraphs(text);

    expect(result).toEqual([
      'Primeiro parágrafo.',
      'Segundo parágrafo com',
      'quebra de linha simples.',
      'Terceiro parágrafo.',
    ]);
  });

  it('deve remover espaços em branco extras e parágrafos vazios', () => {
    const text = `   Primeiro parágrafo.   

    

    Segundo parágrafo.  `;

    const result = breakIntoParagraphs(text);

    expect(result).toEqual(['Primeiro parágrafo.', 'Segundo parágrafo.']);
  });

  it('deve retornar array vazio se texto for vazio ou somente espaços', () => {
    expect(breakIntoParagraphs('')).toEqual([]);
    expect(breakIntoParagraphs('     ')).toEqual([]);
    expect(breakIntoParagraphs('\n\n\n')).toEqual([]);
  });
});

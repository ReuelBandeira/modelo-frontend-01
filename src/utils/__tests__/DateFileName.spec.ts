import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { DateFileName } from '../DateFileName';

describe('DateFileName util', () => {
  const fixedDate = new Date('2025-08-06T12:00:00Z');
  const RealDate = Date;

  beforeAll(() => {
    global.Date = class extends Date {
      constructor() {
        super();
        return fixedDate;
      }

      static now() {
        return fixedDate.getTime();
      }
    } as typeof Date;
  });

  afterAll(() => {
    global.Date = RealDate;
  });

  it('deve retornar data no formato DDMMYYYY para locale pt', () => {
    const result = DateFileName('pt-BR');
    expect(result).toBe('06082025');
  });

  it('deve retornar data no formato MMDDYYYY para outros locales', () => {
    const result = DateFileName('en-US');
    expect(result).toBe('08062025');
  });

  it('deve retornar formato pt para locale começando com pt', () => {
    expect(DateFileName('pt-PT')).toBe('06082025');
  });

  it('deve retornar formato MMDDYYYY para locale diferente de pt', () => {
    expect(DateFileName('fr-FR')).toBe('08062025');
  });

  it('deve usar locale padrão do navegador se não receber argumento', () => {
    Object.defineProperty(global.navigator, 'language', {
      value: 'pt-BR',
      configurable: true,
    });
    expect(DateFileName()).toBe('06082025');
  });
});

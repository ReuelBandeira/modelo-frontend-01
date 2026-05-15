import { formatDate } from '../formatNotificationDate';

describe('formatDate', () => {
  it('deve formatar a data no formato "D Mês" com mês capitalizado', () => {
    const dateStr = '2023-08-05T00:00:00Z';
    const result = formatDate(dateStr);

    expect(result).toBe('5 Ago');
  });

  it('deve remover "de" e ponto final do formato', () => {
    const dateStr = '2023-07-01T00:00:00Z';
    const result = formatDate(dateStr);

    expect(result).toBe('1 Jul');
  });

  it('deve capitalizar corretamente o mês', () => {
    const dateStr = '2023-12-15T00:00:00Z';
    const result = formatDate(dateStr);

    expect(result).toBe('15 Dez');
  });

  it('deve lidar com datas inválidas retornando string "Invalid Date"', () => {
    const invalidDate = 'data-invalida';
    const result = formatDate(invalidDate);

    expect(result).toBe('Invalid Date');
  });
});

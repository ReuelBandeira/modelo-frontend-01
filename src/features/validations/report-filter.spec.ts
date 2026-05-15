import { filterSchema } from './ReportFilter';
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';

dayjs.extend(isSameOrAfter);

describe('filterSchema', () => {
  const defaultValidBase = {
    center: 1,
    startDate: '2024-08-01',
    endDate: '2024-08-02',
  };

  it('deve ser válido com type "crono-bu" e campo "buCrono"', async () => {
    const valid = {
      ...defaultValidBase,
      type: 'crono-bu',
      buCrono: 123,
    };

    await expect(filterSchema.validate(valid)).resolves.toBeTruthy();
  });

  it('deve ser válido com type "crono-responsible" e campos "responsible" e "status"', async () => {
    const valid = {
      ...defaultValidBase,
      type: 'crono-responsible',
      responsible: 42,
      status: 'ativo',
    };

    await expect(filterSchema.validate(valid)).resolves.toBeTruthy();
  });

  it('deve ser válido com type "lob-condition" e campo "lob"', async () => {
    const valid = {
      ...defaultValidBase,
      type: 'lob-condition',
      lob: '123',
    };

    await expect(filterSchema.validate(valid)).resolves.toBeTruthy();
  });

  it('deve ser válido com type "condition-lob-bu" e campo "buCondition"', async () => {
    const valid = {
      ...defaultValidBase,
      type: 'condition-lob-bu',
      buCondition: 10,
    };

    await expect(filterSchema.validate(valid)).resolves.toBeTruthy();
  });

  it('deve falhar se "endDate" for anterior a "startDate"', async () => {
    const invalid = {
      ...defaultValidBase,
      type: 'crono-bu',
      buCrono: 1,
      startDate: '2024-08-10',
      endDate: '2024-08-05',
    };

    await expect(filterSchema.validate(invalid)).rejects.toThrow(
      'common.validations.rangePicker.endStart'
    );
  });

  it('deve aceitar se "endDate" for igual a "startDate"', async () => {
    const valid = {
      ...defaultValidBase,
      type: 'crono-bu',
      buCrono: 1,
      startDate: '2024-08-10',
      endDate: '2024-08-10',
    };

    await expect(filterSchema.validate(valid)).resolves.toBeTruthy();
  });

  it('deve falhar se "type" for inválido', async () => {
    const invalid = {
      ...defaultValidBase,
      type: 'foo-bar',
    };

    await expect(filterSchema.validate(invalid)).rejects.toThrow();
  });
});

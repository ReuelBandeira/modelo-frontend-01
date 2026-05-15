import { describe, it, expect } from 'vitest';
import { descriptionSchema } from './Descriptions';
import { ValidationFormEnum } from '@/features/Requests/enums';

describe('descriptionSchema', () => {
  const validData = {
    description: 'Esta é uma descrição válida.',
    cronAwareAmplitude: true,
    cronAwareLob: false,
    cronUserId: 123,
    cronDeadLine: '2025-08-10',
  };

  it('deve validar dados completos corretamente', async () => {
    await expect(descriptionSchema.validate(validData)).resolves.toBeTruthy();
  });

  it('deve aceitar campos opcionais ausentes', async () => {
    const minimalData = {
      description: 'Texto obrigatório apenas.',
    };

    await expect(descriptionSchema.validate(minimalData)).resolves.toBeTruthy();
  });

  it('deve rejeitar quando description estiver ausente', async () => {
    const invalidData = { ...validData, description: undefined };

    await expect(descriptionSchema.validate(invalidData)).rejects.toThrow(
      ValidationFormEnum.Required
    );
  });

  it('deve rejeitar quando description ultrapassar 250 caracteres', async () => {
    const longText = 'a'.repeat(251);

    const invalidData = { ...validData, description: longText };

    await expect(descriptionSchema.validate(invalidData)).rejects.toThrow(
      'Limite de 250 caracteres'
    );
  });

  it('deve aceitar cronUserId e cronDeadLine como opcionais', async () => {
    const partialData = {
      description: 'Só descrição',
      cronAwareAmplitude: false,
    };

    await expect(descriptionSchema.validate(partialData)).resolves.toBeTruthy();
  });

  it('deve rejeitar cronUserId inválido se informado como string', async () => {
    const invalidData = {
      ...validData,
      cronUserId: 'abc',
    };

    await expect(descriptionSchema.validate(invalidData)).rejects.toThrow();
  });
});

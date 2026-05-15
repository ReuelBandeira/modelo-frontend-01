import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ValidationFormEnum } from '@/features/Requests/enums';

vi.mock('@/features/Cronoanalysis/services/get-validate-it-version');
vi.mock('@/features/WorkInstructions/services');

let requestsSchema: any;
let getWorkInstruction: any;
let GetValidateItVersion: any;

describe('requestsSchema', () => {
  beforeEach(async () => {
    vi.resetModules();

    const mod = await import('@/features/validations/Request');
    requestsSchema = mod.requestsSchema;

    getWorkInstruction = (await import('@/features/WorkInstructions/services'))
      .getWorkInstruction;
    GetValidateItVersion = (
      await import('@/features/Cronoanalysis/services/get-validate-it-version')
    ).GetValidateItVersion;
  });

  it('rejeita se IT já existir (exists = true)', async () => {
    getWorkInstruction.mockResolvedValue({ worInsDocNumber: 'DOC123' });
    GetValidateItVersion.mockResolvedValue({ data: true }); // IT já existe

    const baseData = {
      cronBranchId: 1,
      cronWorkInstructionId: 1,
      cronProductId: 1,
      worInsStatus: true,
      cronRevisionVersion: '1',
      cronUserId: 1,
      cronDeadLine: '2099-12-31',
      cronDescription: 'Descrição válida',
    };

    try {
      await requestsSchema.validate(baseData);
      throw new Error('Deveria ter rejeitado a validação, mas validou.');
    } catch (err: any) {
      expect(err.message).toBe(ValidationFormEnum.Duplicated);
    }
  });

  it('valida com sucesso se IT não existir', async () => {
    getWorkInstruction.mockResolvedValue({ worInsDocNumber: 'DOC123' });
    GetValidateItVersion.mockResolvedValue({ data: false });

    const baseData = {
      cronBranchId: 1,
      cronWorkInstructionId: 1,
      cronProductId: 1,
      worInsStatus: true,
      cronRevisionVersion: '1',
      cronUserId: 1,
      cronDeadLine: '2099-12-31',
      cronDescription: 'Descrição válida',
    };

    await expect(requestsSchema.validate(baseData)).resolves.toEqual(baseData);
  });
});

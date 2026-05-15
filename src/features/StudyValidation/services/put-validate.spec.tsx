import { putValidateStudy } from './put-validate-study';
import { api } from '@lib/axios';
import { vi } from 'vitest';

vi.mock('@lib/axios'); // 👈 substitui jest.mock

const basePayload = {
  cronStudyDescription: undefined,
  cronAwareAmplitude: undefined,
  cronAwareLob: undefined,
  cronUserId: undefined,
  cronDeadLine: undefined,
};

const requestNotExistsPayload = {
  ...basePayload,
  cronId: 999,
  status: 3,
};

describe('putValidateStudy API Function', () => {
  it('should approve study successfully (status 3)', async () => {
    vi.mocked(api.put).mockResolvedValue({
      data: { message: 'Cronoanalysis study validate successfully.' },
    });

    const payload = { ...basePayload, cronId: 1, status: 3 };
    const response = await putValidateStudy(payload);

    expect(api.put).toHaveBeenCalledWith('CronoanalysisRequest/ValidateStudy', payload);
    expect(response.data.message).toBe('Cronoanalysis study validate successfully.');
  });

  it('should reject study successfully (status 4)', async () => {
    vi.mocked(api.put).mockResolvedValue({
      data: { message: 'Cronoanalysis study validate successfully.' },
    });

    const payload = { ...basePayload, cronId: 2, status: 4 };
    const response = await putValidateStudy(payload);

    expect(api.put).toHaveBeenCalledWith('CronoanalysisRequest/ValidateStudy', payload);
    expect(response.data.message).toBe('Cronoanalysis study validate successfully.');
  });

  it('should return already validated error', async () => {
    vi.mocked(api.put).mockResolvedValue({
      data: { message: 'Cronoanalysis study already validated.' },
    });

    const payload = { ...basePayload, cronId: 3, status: 3 };
    const response = await putValidateStudy(payload);

    expect(api.put).toHaveBeenCalledWith('CronoanalysisRequest/ValidateStudy', payload);
    expect(response.data.message).toBe('Cronoanalysis study already validated.');
  });

  it('should return invalid status error', async () => {
    vi.mocked(api.put).mockResolvedValue({
      data: { message: 'Status inválido para a coleta.' },
    });

    const payload = { ...basePayload, cronId: 4, status: 5 };
    const response = await putValidateStudy(payload);

    expect(api.put).toHaveBeenCalledWith('CronoanalysisRequest/ValidateStudy', payload);
    expect(response.data.message).toBe('Status inválido para a coleta.');
  });

  it('should return request not exists error', async () => {
    vi.mocked(api.put).mockResolvedValue({
      data: { message: 'Cronoanalysis Request not exists.' },
    });

    const response = await putValidateStudy(requestNotExistsPayload);

    expect(api.put).toHaveBeenCalledWith(
      'CronoanalysisRequest/ValidateStudy',
      requestNotExistsPayload
    );
    expect(response.data.message).toBe('Cronoanalysis Request not exists.');
  });

  it('should handle API errors properly', async () => {
    vi.mocked(api.put).mockRejectedValue(new Error('API Error'));

    const payload = { ...basePayload, cronId: 1, status: 3 };

    await expect(putValidateStudy(payload)).rejects.toThrow('API Error');
    expect(api.put).toHaveBeenCalledWith('CronoanalysisRequest/ValidateStudy', payload);
  });
});

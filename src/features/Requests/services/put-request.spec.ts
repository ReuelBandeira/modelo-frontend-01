// tests/services/putRequest.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { putRequest } from './put-request';
import { api } from '@/lib/axios';
import dayjs from 'dayjs';
import { mockRequestsRequestResponse } from '@/test-utils/mocks/RequestResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    put: vi.fn(),
  },
}));

describe('putRequest service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve enviar o PUT com dados e data formatada corretamente', async () => {
    (api.put as any).mockResolvedValueOnce({
      data: mockRequestsRequestResponse,
    });

    const input = {
      cronId: 1,
      cronUserId: 123,
      cronDeadLine: '2025-08-10T12:00:00',
      cronDescription: 'Descrição de teste',
    };

    const expectedDate = dayjs(input.cronDeadLine).utc().toISOString();

    const result = await putRequest(input);

    expect(api.put).toHaveBeenCalledWith(`/CronoanalysisRequest/1`, {
      cronUserId: 123,
      cronDeadLine: expectedDate,
      cronDescription: 'Descrição de teste',
    });

    expect(result).toEqual(mockRequestsRequestResponse);
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro no PUT');
    (api.put as any).mockRejectedValueOnce(error);

    await expect(
      putRequest({
        cronId: 2,
        cronUserId: 456,
        cronDeadLine: '2025-08-15T09:00:00',
        cronDescription: 'Falha esperada',
      })
    ).rejects.toThrow('Erro no PUT');

    expect(api.put).toHaveBeenCalled();
  });
});

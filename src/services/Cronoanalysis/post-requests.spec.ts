// tests/services/postRequest.test.ts
import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { postRequest } from './post-requests';
import { api } from '@lib/axios';
import type { PostRequestContent } from '@/interfaces/Cronoanalysis/IRequest';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { mockResponsePostRequestContent } from '@/test-utils/mocks/PostRequestContent';

dayjs.extend(utc);

vi.mock('@lib/axios', () => ({
  api: {
    post: vi.fn() as unknown as (
      url: string,
      body: unknown
    ) => Promise<{ data: PostRequestContent }>,
  },
}));

describe('postRequest service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve formatar a data corretamente e enviar a requisição para a API', async () => {
    const input = {
      cronBusinessUnitId: 1,
      cronProductId: 2,
      cronWorkstationId: 3,
      cronUserId: 4,
      cronDeadLine: '2025-08-10T12:00:00',
      cronDescription: 'Solicitação de teste',
    };

    const formattedDate = dayjs(input.cronDeadLine).utc().toISOString();

    const expectedPayload = {
      cronCenterId: 1,
      cronProductId: 2,
      cronWorkstationId: 3,
      cronUserId: 4,
      cronDeadLine: formattedDate,
      cronDescription: 'Solicitação de teste',
    };

    (api.post as Mock).mockResolvedValue({
      data: mockResponsePostRequestContent,
    });

    const result = await postRequest(input);

    expect(api.post).toHaveBeenCalledWith(
      '/CronoanalysisRequest',
      expectedPayload
    );
    expect(result).toEqual(mockResponsePostRequestContent);
  });
});

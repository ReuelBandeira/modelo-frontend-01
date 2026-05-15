import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetAvnavMyPendings } from './get-avnav-mypending';
import { api } from '@/lib/axios';

// Mock do api.get
vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string,
      config: {
        params: Record<string, string | number | undefined>;
        headers: Record<string, string | number | undefined>;
      }
    ) => Promise<{
      data: any[];
      headers: Record<string, string>;
    }>,
  },
}));

describe('GetAvnavMyPendings service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar as pendências de AvNav com paginação', async () => {
    const mockData = [
      {
        id: 1,
        cronId: 10,
        workId: 20,
        status: 1,
      },
      {
        id: 2,
        cronId: 11,
        workId: 21,
        status: 2,
      },
    ];

    const mockHeaders = {
      'x-total-count': '20',
      'x-page-size': '5',
      'x-current-page': '2',
      'x-total-pages': '4',
    };

    (api.get as Mock).mockResolvedValue({
      data: mockData,
      headers: mockHeaders,
    });

    const result = await GetAvnavMyPendings({
      page: 2,
      limit: 5,
      Status: 1,
      CronId: 10,
      AvNavId: 99,
      WorkInsDocNumber: 'DOC-001',
    });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavStudy/user-pending',
      {
        params: {
          Status: 1,
          AvNavId: 99,
          CronId: 10,
          WorkInsDocNumber: 'DOC-001',
        },
        headers: {
          'X-Page-Number': '2',
          'X-Page-Size': 5,
        },
      }
    );

    expect(result).toEqual({
      data: mockData,
      count: 20,
      limit: 5,
      page: 1, // current-page - 1
      pages: 4,
    });
  });

  it('deve usar página padrão 1 quando page não for informado', async () => {
    const mockHeaders = {
      'x-total-count': '0',
      'x-page-size': '10',
      'x-current-page': '1',
      'x-total-pages': '0',
    };

    (api.get as Mock).mockResolvedValue({
      data: [],
      headers: mockHeaders,
    });

    const result = await GetAvnavMyPendings({
      page: undefined,
      limit: 10,
    });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavStudy/user-pending',
      {
        params: {
          Status: undefined,
          AvNavId: undefined,
          CronId: undefined,
          WorkInsDocNumber: undefined,
        },
        headers: {
          'X-Page-Number': '1',
          'X-Page-Size': 10,
        },
      }
    );

    expect(result).toEqual({
      data: [],
      count: 0,
      limit: 10,
      page: 0,
      pages: 0,
    });
  });
});

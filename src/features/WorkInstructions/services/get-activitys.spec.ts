// tests/services/getActivitys.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getActivitys } from './get-activitys';
import { api } from '@lib/axios';
import { mockDataActivityResponse } from '@/test-utils/mocks/ActivityResponse';

vi.mock('@lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('getActivitys service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar a lista de atividades corretamente', async () => {
    
    (api.get as jest.Mock).mockResolvedValue({ data: mockDataActivityResponse });

    const result = await getActivitys();

    expect(api.get).toHaveBeenCalledWith('/Activity');
    expect(result).toEqual(mockDataActivityResponse);
  });
});

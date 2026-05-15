import { describe, it, expect, afterEach, vi } from 'vitest';
import { api } from '@/lib/axios';
import { GetCreateCollection } from '../get-create-collect';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

const mockedApi = api as unknown as {
  get: ReturnType<typeof vi.fn>;
};

describe('GetCreateCollection', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should call the API with the correct ID', async () => {
    const testId = 456;
    mockedApi.get.mockResolvedValueOnce({
      data: { message: 'Success' },
      status: 200,
    });

    await GetCreateCollection({ id: testId });

    expect(mockedApi.get).toHaveBeenCalledWith(`/CronoanalysisRequest/Collect/${testId}`);
  });

  it('should handle network error', async () => {
    const networkError = new Error('Network Error');
    mockedApi.get.mockRejectedValueOnce(networkError);

    await expect(GetCreateCollection({ id: 123 })).rejects.toThrow('Network Error');

    expect(mockedApi.get).toHaveBeenCalledTimes(1);
  });
});

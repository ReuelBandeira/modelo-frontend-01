import { describe, it, expect, afterEach, vi } from 'vitest';
import { api } from '@/lib/axios';
import { getSummary } from '../get-summary';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

const mockedApi = api as unknown as {
  get: ReturnType<typeof vi.fn>;
};

describe('getSummary', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should call the API with the correct ID', async () => {
    const testId = 456;
    mockedApi.get.mockResolvedValueOnce({
      data: { message: 'Success' },
      status: 200,
    });

    await getSummary({ id: testId });

    expect(mockedApi.get).toHaveBeenCalledWith(`DataCollectionSummary/${testId}`);
  });

  it('should handle network error', async () => {
    const networkError = new Error('Network Error');
    mockedApi.get.mockRejectedValueOnce(networkError);

    await expect(getSummary({ id: 123 })).rejects.toThrow('Network Error');
    expect(mockedApi.get).toHaveBeenCalledTimes(1);
  });
});

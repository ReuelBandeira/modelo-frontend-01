import { describe, it, expect, afterEach, vi } from 'vitest';
import { api } from '@lib/axios';
import { putSummaryValidation } from '../put-summary-validation';

vi.mock('@lib/axios', () => ({
  api: {
    put: vi.fn(),
  },
}));

const mockedApi = api as unknown as {
  put: ReturnType<typeof vi.fn>;
};

describe('putSummaryValidation', () => {
  const mockRequestData = {
    id: 123,
  };

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should update data collection successfully', async () => {
    const mockResponse = {
      id: 123,
      message: 'Data collection updated successfully',
    };

    mockedApi.put.mockResolvedValueOnce({
      data: mockResponse,
      status: 200,
    });

    const result = await putSummaryValidation(mockRequestData);

    expect(mockedApi.put).toHaveBeenCalledTimes(1);
    expect(mockedApi.put).toHaveBeenCalledWith('/DataCollectionSummary?dataCronId=123');
    expect(result).toEqual(mockResponse);
  });

  it('should handle network error', async () => {
    const networkError = new Error('Network Error');
    mockedApi.put.mockRejectedValueOnce(networkError);

    await expect(putSummaryValidation(mockRequestData)).rejects.toThrow('Network Error');
    expect(mockedApi.put).toHaveBeenCalledTimes(1);
  });
});

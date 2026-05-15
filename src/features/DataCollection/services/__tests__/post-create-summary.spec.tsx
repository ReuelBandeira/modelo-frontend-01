import { describe, it, expect, afterEach, vi } from 'vitest';
import { apiSilent } from '@lib/axios';
import { postCreateSummary } from '../post-create-summary';
import { MessageResponse } from '../../types/dataCollections';

vi.mock('@lib/axios');

const mockedApi = apiSilent as unknown as {
  post: ReturnType<typeof vi.fn>;
};

describe('postCreateSummary', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should create summary successfully', async () => {
    const mockResponse: MessageResponse = {
      message: 'Summary created successfully',
    };

    mockedApi.post.mockResolvedValueOnce({
      data: mockResponse,
      status: 200,
    });

    const result = await postCreateSummary({ id: 123 });

    expect(mockedApi.post).toHaveBeenCalledTimes(1);
    expect(mockedApi.post).toHaveBeenCalledWith('/DataCollectionSummary?dataCronId=123');

    expect(result).toEqual(mockResponse);
    expect(result.message).toBe('Summary created successfully');
  });

  it('should handle API error', async () => {
    mockedApi.post.mockRejectedValueOnce(new Error('Network Error'));

    await expect(postCreateSummary({ id: 999 })).rejects.toThrow('Network Error');

    expect(mockedApi.post).toHaveBeenCalledWith('/DataCollectionSummary?dataCronId=999');
    expect(mockedApi.post).toHaveBeenCalledTimes(1);
  });
});

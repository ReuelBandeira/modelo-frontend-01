// src/features/Requests/__tests__/PutDataCollection.test.ts
import { describe, it, expect, afterEach, vi } from 'vitest';
import { api } from '@lib/axios';
import { PutDataCollection } from '../put-data-collection';
import { WorkInstruction } from '@/features/Requests/types/workinstructions';

vi.mock('@lib/axios');

const mockedApi = api as unknown as {
  put: ReturnType<typeof vi.fn>;
};

describe('PutDataCollection', () => {
  const mockWorkInstructions: WorkInstruction[] = [];

  const mockRequestData = {
    id: 123,
    CronStudyConducted: 'Analista A',
    CronTurnId: '2',
    CronStudyReview: 'Revisão concluída',
    WorkInstructions: mockWorkInstructions,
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

    const result = await PutDataCollection(mockRequestData);

    expect(mockedApi.put).toHaveBeenCalledTimes(1);
    expect(mockedApi.put).toHaveBeenCalledWith('/CronoanalysisRequest/collect/123', {
      CronStudyConducted: 'Analista A',
      CronTurnId: '2',
      CronStudyReview: 'Revisão concluída',
      WorkInstructions: mockWorkInstructions,
    });
    expect(result).toEqual(mockResponse);
  });

  it('should handle network error', async () => {
    const networkError = new Error('Network Error');
    mockedApi.put.mockRejectedValueOnce(networkError);

    await expect(PutDataCollection(mockRequestData)).rejects.toThrow('Network Error');
    expect(mockedApi.put).toHaveBeenCalledTimes(1);
  });
});

import { describe, expect, it, vi } from 'vitest';
import { handleGetOptions } from '../handleGetOptionsPaginated';
import { ContentResponse } from '@/@types/content-response';

describe('handleGetOptions', () => {
  it('deve retornar o número da próxima página quando há mais páginas disponíveis', async () => {
    const mockFetchOptions = vi.fn();
    const pageParam = 1;
    const params = { query: 'test' };

    const mockApiResponse: ContentResponse<string[]> = {
      data: [['item A', 'item B']],
      page: 1,
      pages: 5,
      limit: 10,
      count: 50,
    };

    mockFetchOptions.mockResolvedValue(mockApiResponse);

    const result = await handleGetOptions({
      pageParam,
      fetchOptions: mockFetchOptions,
      params,
    });

    expect(mockFetchOptions).toHaveBeenCalledWith(params);

    expect(result).toEqual({
      data: mockApiResponse.data,
      nextPage: pageParam + 1, // Esperamos 1 + 1 = 2
      totalPages: mockApiResponse.pages,
    });
  });

  it('deve retornar "undefined" para a próxima página quando estiver na última página', async () => {
    const mockFetchOptions = vi.fn();
    const pageParam = 4;
    const params = { query: 'last' };

    const mockApiResponse: ContentResponse<string[]> = {
      data: [['item C', 'item D']],
      page: 4,
      pages: 5,
      limit: 10,
      count: 50,
    };

    mockFetchOptions.mockResolvedValue(mockApiResponse);

    const result = await handleGetOptions({
      pageParam,
      fetchOptions: mockFetchOptions,
      params,
    });

    expect(mockFetchOptions).toHaveBeenCalledWith(params);

    expect(result).toEqual({
      data: mockApiResponse.data,
      nextPage: undefined,
      totalPages: mockApiResponse.pages,
    });
  });
});

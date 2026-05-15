
import { renderHook } from '@testing-library/react';
import { useEnsurePaginatedItemLoaded } from './useEnsurePaginatedItemLoaded';
import { act } from 'react-dom/test-utils';
import { vi } from 'vitest';

describe('useEnsurePaginatedItemLoaded', () => {
  it('não deve chamar fetchNextPage se value for undefined', () => {
    const fetchNextPage = vi.fn();
    renderHook(() =>
      useEnsurePaginatedItemLoaded(undefined, [], 'id', fetchNextPage, true)
    );

    expect(fetchNextPage).not.toHaveBeenCalled();
  });

  it('não deve chamar fetchNextPage se hasNextPage for false', () => {
    const fetchNextPage = vi.fn();
    renderHook(() =>
      useEnsurePaginatedItemLoaded(5, [], 'id', fetchNextPage, false)
    );

    expect(fetchNextPage).not.toHaveBeenCalled();
  });

  it('deve chamar fetchNextPage até encontrar o item', async () => {
    const pages = [{ data: [{ id: 1 }, { id: 2 }] }];

    const newPage = { data: [{ id: 3 }, { id: 4 }] };
    const finalPage = { data: [{ id: 5 }] };

    const fetchNextPage = vi
      .fn()
      .mockResolvedValueOnce({ data: { pages: [newPage] } })
      .mockResolvedValueOnce({ data: { pages: [finalPage] } });

    await act(async () => {
      renderHook(() =>
        useEnsurePaginatedItemLoaded(5, pages, 'id', fetchNextPage, true)
      );
    });

    expect(fetchNextPage).toHaveBeenCalledTimes(2);
  });

  it('deve parar ao encontrar o item', async () => {
    const pages = [{ data: [{ id: 1 }] }];
    const nextPages = [{ data: [{ id: 2 }, { id: 3 }] }];
    const finalPages = [{ data: [{ id: 4 }] }];

    const fetchNextPage = vi
      .fn()
      .mockResolvedValueOnce({ data: { pages: nextPages } })
      .mockResolvedValueOnce({ data: { pages: finalPages } });

    await act(async () => {
      renderHook(() =>
        useEnsurePaginatedItemLoaded(4, pages, 'id', fetchNextPage, true)
      );
    });

    expect(fetchNextPage).toHaveBeenCalledTimes(2);
  });
});

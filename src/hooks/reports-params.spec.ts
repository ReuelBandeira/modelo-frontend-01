import { describe, it, expect, vi, beforeEach } from 'vitest';
import { reportsOwnerParams } from './reportsOwnerParams';
import { useSearchParams } from 'react-router-dom';

vi.mock('react-router-dom', () => ({
  useSearchParams: vi.fn(),
}));

describe('reportsOwnerParams', () => {
  const mockSetSearchParams = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar valores padrão corretamente', () => {
    (useSearchParams as unknown as ReturnType<typeof vi.fn>).mockReturnValue([
      {
        get: (key: string) => {
          const mockValues: Record<string, string | null> = {
            page: '2',
            limit: '15',
            BusId: '3',
            CenId: '4',
            DateStart: '2024-01-01',
            DateEnd: '2024-12-31',
          };
          return mockValues[key] ?? null;
        },
      },
      mockSetSearchParams,
    ]);

    const result = reportsOwnerParams();

    expect(result).toEqual({
      page: 2,
      limit: 15,
      BusId: undefined,
      CenId: undefined,
      DateStart: undefined,
      DateEnd: undefined,
      setSearchParams: mockSetSearchParams,
    });
  });
});

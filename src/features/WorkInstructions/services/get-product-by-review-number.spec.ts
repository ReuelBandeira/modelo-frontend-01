// tests/services/GetValidationProductByReviewNumber.test.ts
import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetValidationProductByReviewNumber } from './get-product-by-review-number';
import { api } from '@lib/axios';

type GetValidationProductByReviewNumberParam = {
  productId: string;
  documentNumber: string;
  reviewNumber: string;
};

vi.mock('@lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (url: string) => Promise<{ data: any }>,
  },
}));

describe('GetValidationProductByReviewNumber service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve chamar o endpoint correto e retornar os dados', async () => {
    const mockResponseData = { valid: true, message: 'Valid product' };

    (api.get as Mock).mockResolvedValue({ data: mockResponseData });

    const params: GetValidationProductByReviewNumberParam = {
      productId: '123',
      documentNumber: '456',
      reviewNumber: '789',
    };

    const result = await GetValidationProductByReviewNumber(params);

    expect(api.get).toHaveBeenCalledWith('/ConfigWorkInstruction/123/789/456');
    expect(result).toEqual({ data: mockResponseData });
  });
});

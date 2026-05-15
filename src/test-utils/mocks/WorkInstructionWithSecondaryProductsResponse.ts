import type { WorkInstructionWithSecondaryProductsResponse } from '@/features/WorkInstructions/types';

import type { ProductResponse } from '@/features/Products/types/products';

export const mockDataProductResponse: ProductResponse = {
  proId: 1,
  proCode: 'PROD001',
  businessUnit: {
    busAcronym: 'AM',
    busId: 23,
    busName: 'Mouse',
  },
  proName: 'Produto Secundário 1',
  proDescription: 'Descrição do produto secundário 1',
  proStatus: true,
  createdAt: '2025-08-01T00:00:00Z',
  updatedAt: null,
  deletedAt: null,
};

export const mockDataWorkInstructionWithSecondaryProductsResponse: WorkInstructionWithSecondaryProductsResponse =
  {
    worInsId: 123,
    worInsDocNumber: 'DOC-456',
    worInsProductCode: 'PROD-PRIMARY-001',
    worInsReviewNumber: 2,
    worInsStatus: true,
    worInsSecondaryProducts: [mockDataProductResponse],
  };

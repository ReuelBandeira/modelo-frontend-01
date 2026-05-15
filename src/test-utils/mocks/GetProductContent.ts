import { ProductResponse } from "@/features/Products/types/products";

export const mockDataProductResponse: ProductResponse = {
  proId: 1,
  businessUnit: {
    busId: 10,
    busAcronym: 'BU-SP',
    busName: 'São Paulo',
  },
  proCode: 'P001',
  proName: 'Produto 1',
  proDescription: 'Descrição do produto 1',
  proStatus: true,
  createdAt: '2025-08-01T00:00:00Z',
  updatedAt: null,
  deletedAt: null,
};

export const mockHeaders = {
  'x-total-count': '100',
  'x-page-size': '10',
  'x-current-page': '2',
  'x-total-pages': '10',
};

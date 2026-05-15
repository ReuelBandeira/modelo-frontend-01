import type { ProductResponse } from '@/features/Products/types/products';

export const mockProductProductResponse: ProductResponse = {
  businessUnit: {
    busAcronym: 'AM-Mouse',
    busId: 32,
    busName: 'AM-Mouse',
  },
  createdAt: '2024-06-01T12:00:00Z',
  deletedAt: null,
  proCode: 'P001',
  proDescription: 'Descrição do produto',
  proId: 1,
  proName: 'Produto Teste',
  proStatus: true,
  updatedAt: '2024-06-02T12:00:00Z',
};

export const mockProductsProductResponse: ProductResponse[] = [
  {
    businessUnit: {
      busAcronym: 'AM-Mouse',
      busId: 32,
      busName: 'AM-Mouse',
    },
    createdAt: '2024-06-01T12:00:00Z',
    deletedAt: null,
    proCode: 'P001',
    proDescription: 'Descrição do produto',
    proId: 1,
    proName: 'Produto Teste',
    proStatus: true,
    updatedAt: '2024-06-02T12:00:00Z',
  },
  {
    businessUnit: {
      busAcronym: 'AM-Mouse',
      busId: 32,
      busName: 'AM-Mouse',
    },
    createdAt: '2024-06-01T12:00:00Z',
    deletedAt: null,
    proCode: 'P001',
    proDescription: 'Descrição do produto',
    proId: 2,
    proName: 'Produto Teste',
    proStatus: true,
    updatedAt: '2024-06-02T12:00:00Z',
  },
];

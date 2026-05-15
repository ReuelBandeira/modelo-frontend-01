import type { FilialResponse } from '@/features/Filials/types/filials';

export const mockFilialFilialResponse: FilialResponse = {
  cenId: 1,
  cenName: 'Filial Teste',
  cenStatus: false,
  createdAt: '2024-01-01T00:00:00Z',
  deletedAt: null,
  updatedAt: '2024-01-02T00:00:00Z',
};

export const mockFilialsFilialResponse: FilialResponse[] = [
  {
    cenId: 1,
    cenName: 'Filial Teste',
    cenStatus: false,
    createdAt: '2024-01-01T00:00:00Z',
    deletedAt: null,
    updatedAt: '2024-01-02T00:00:00Z',
  },
  {
    cenId: 2,
    cenName: 'Filial Teste',
    cenStatus: false,
    createdAt: '2024-01-01T00:00:00Z',
    deletedAt: null,
    updatedAt: '2024-01-02T00:00:00Z',
  },
];

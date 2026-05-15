import type { TurnResponse } from '@/features/Turns/types/turns';

export const mockTurnTurnResponse: TurnResponse = {
  createdAt: '2024-01-01T08:00:00Z',
  updatedAt: '2024-01-01T17:00:00Z',
  deletedAt: null,
  shiId: 22,
  shiName: 'Shift 1',
};

export const mockTurnsTurnResponse: TurnResponse[] = [
  {
    createdAt: '2024-01-01T08:00:00Z',
    updatedAt: '2024-01-01T17:00:00Z',
    deletedAt: null,
    shiId: 22,
    shiName: 'Shift 1',
  },
  {
    createdAt: '2024-01-01T08:00:00Z',
    updatedAt: '2024-01-01T17:00:00Z',
    deletedAt: null,
    shiId: 23,
    shiName: 'Shift 1',
  },
];

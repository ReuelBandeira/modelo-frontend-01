import type { GetRequestContent } from '@/features/Requests/types/requests';

export const mockDataGetRequestContent: GetRequestContent = {
  createdAt: '2024-06-01T12:00:00Z',
  cronCenterId: 101,
  cronDeadLine: '2024-06-30T23:59:59Z',
  cronId: 1,
  cronProductId: 2001,
  cronRevisionVersion: 3,
  cronStatus: 1,
  cronStatusCollect: 2,
  cronStudyConducted: 'John Doe',
  cronStudyDescription: 'Estudo de análise de tempo para linha de montagem.',
  cronStudyReview: 'Jane Smith',
  cronStudyVersion: '2',
  cronTurnId: 5,
  cronUserId: 42,
  cronWorkstationId: 7,
  worInsDocNumber: '12345',
  worInsReviewNumber: 1,
  workInstructions: [
    {
      id: 1,
      description: 'Montar componente A',
      duration: 120,
    },
    {
      id: 2,
      description: 'Testar componente B',
      duration: 90,
    },
  ],
};

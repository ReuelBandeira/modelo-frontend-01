import type { InstructionResponse } from '@/features/Instructions/types/instructions';

export const mockInstructionInstructionResponse: InstructionResponse = {
  createdAt: '2024-06-01T00:00:00Z',
  deletedAt: null,
  updatedAt: '2024-06-02T00:00:00Z',
  worInsDocNumber: 2345,
  worInsId: 3,
  worInsProductId: 365,
  worInsReviewNumber: 6,
  worInsStatus: true,
};

export const mockInstructionsInstructionResponse: InstructionResponse[] = [
  {
    createdAt: '2024-06-01T00:00:00Z',
    deletedAt: null,
    updatedAt: '2024-06-02T00:00:00Z',
    worInsDocNumber: 2345,
    worInsId: 3,
    worInsProductId: 365,
    worInsReviewNumber: 6,
    worInsStatus: true,
  },
  {
    createdAt: '2024-06-01T00:00:00Z',
    deletedAt: null,
    updatedAt: '2024-06-02T00:00:00Z',
    worInsDocNumber: 2345,
    worInsId: 4,
    worInsProductId: 365,
    worInsReviewNumber: 6,
    worInsStatus: true,
  },
];

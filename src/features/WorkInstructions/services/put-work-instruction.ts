import { api } from '@lib/axios';

type putWorkInstructionParams = {
  id: number;
  worInsProductId: number;
  worInsDocNumber: string;
  worInsReviewNumber: number;
  worInsDescription: string;
};

export async function putWorkInstruction({
  id,
  worInsProductId,
  worInsDocNumber,
  worInsReviewNumber,
  worInsDescription,
}: putWorkInstructionParams) {
  const response = await api.put(`/ConfigWorkInstruction/${id}`, {
    worInsProductId,
    worInsDocNumber,
    worInsReviewNumber,
    worInsDescription,
  });

  return response.data;
}

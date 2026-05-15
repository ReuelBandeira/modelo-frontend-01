import { WorkInstructionResponse } from '@/features/WorkInstructions/types/work-instruction';

import { apiSilent } from '@lib/axios';

type GetWorkInstructionParams = {
  id: number;
};

export async function getWorkInstruction({ id }: GetWorkInstructionParams) {
  const response = await apiSilent.get<WorkInstructionResponse>(
    `/ConfigWorkInstruction/${id}`
  );

  return response.data;
}

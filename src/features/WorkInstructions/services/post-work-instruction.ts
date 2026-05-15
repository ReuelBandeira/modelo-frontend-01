import { LineTypeResponse } from '@/features/WorkInstructions/types/line-types';

import { api } from '@lib/axios';

type WorkInstations = {
  worPosition: number;
  worActivityId: string;
  worDescription: string;
  workEfficiency: number;
  workYield: number;
  worHcLine: number;
  worFrequency: number;
  // worHC: number;
};

type PostWorkInstruction = {
  worInsReviewNumber: number;
  worInsDocNumber: string;
  worInsDescription: string;
  worInsProductId: number;
  worInsSecProductsIds: number[];
  worInsLineTypeId: number;
  worHcMonitor: number;
  worHcSupport: number;
  worHcLineSupply: number;
  worHcAreakit: number;
  worInsWorkstations: WorkInstations[];
};

export async function postWorkInstruction(
  workInstruction: PostWorkInstruction
) {
  const response = await api.post<LineTypeResponse[]>(
    `/ConfigWorkInstruction`,
    workInstruction
  );

  return response.data;
}

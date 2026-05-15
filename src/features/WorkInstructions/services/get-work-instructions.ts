import {
  WorkInstructionContent,
  WorkInstructionResponse,
} from '@/features/WorkInstructions/types/work-instruction';

import { api } from '@lib/axios';

type GetWorkInstructionsParams = {
  page?: number;
  limit?: number;
  worInsDocNumber?: string;
  worInsProductCode?: string;
  worInsStatus?: string;
};

export async function getWorkInstructions({
  page,
  limit,
  worInsDocNumber,
  worInsProductCode,
  worInsStatus,
}: GetWorkInstructionsParams): Promise<WorkInstructionContent> {
  const { data, headers } = await api.get<WorkInstructionResponse[]>(
    `/ConfigWorkInstruction`,
    {
      headers: { 'X-Page-Number': `${page ?? 1}`, 'X-Page-Size': limit },
      params: { worInsDocNumber, worInsProductCode, worInsStatus },
    }
  );

  return {
    data,
    count: parseInt(headers['x-total-count']),
    limit: parseInt(headers['x-page-size']),
    page: parseInt(headers['x-current-page']) - 1,
    pages: parseInt(headers['x-total-pages']),
  };
}

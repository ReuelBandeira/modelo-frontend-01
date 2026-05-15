import { WorkInstructionWithSecondaryProductsContent, WorkInstructionWithSecondaryProductsResponse } from '@/features/WorkInstructions/types';

import { apiSilent } from '@lib/axios';

export type GetSecondaryProductsParam = {
  page: number | undefined;
  limit: number | undefined;
  id?: number;
};

export const GetSecondaryProducts = async ({
  limit = 10,
  page,
  id,
}: GetSecondaryProductsParam): Promise<WorkInstructionWithSecondaryProductsContent> => {
  const { data, headers } =
    await apiSilent.get<WorkInstructionWithSecondaryProductsResponse>(
      `ConfigWorkInstruction/secondary/products/${id}`,
      {
        headers: { 'X-Page-Number': `${page}`, 'X-Page-Size': limit },
      }
    );

  return {
    data,
    count: parseInt(headers['x-total-count']),
    limit: parseInt(headers['x-page-size']),
    page: parseInt(headers['x-current-page']) - 1,
    pages: parseInt(headers['x-total-pages']),
  };
};

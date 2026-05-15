import { LineTypeResponse } from '@/features/WorkInstructions/types/line-types';

import { apiSilent } from '@lib/axios';

export type GetLineTypesParam = {
  page: number | undefined;
  limit: number | undefined;
  name?: string;
};

export async function getLineTypes({ page, limit, name }: GetLineTypesParam) {
  const { data, headers } = await apiSilent.get<LineTypeResponse[]>(
    `/LineType?Name=${name}`,
    {
      headers: { 'X-Page-Number': `${page}`, 'X-Page-Size': limit },
    }
  );

  return {data, count: parseInt(headers['x-total-count']),
    limit: parseInt(headers['x-page-size']),
    page: parseInt(headers['x-current-page']) - 1,
    pages: parseInt(headers['x-total-pages']),};
}
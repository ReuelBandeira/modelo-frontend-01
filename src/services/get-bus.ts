import { IBUResponse, IBUContent } from '@/interfaces/BU/IBU';

import { apiSilent } from '@lib/axios';

export type GetBusParam = {
  page: number | undefined;
  limit: number | undefined;
  bu?: string;
};

export const GetBUs = async ({
  limit,
  page,
  bu
}: GetBusParam): Promise<IBUContent> => {
  const { data, headers } = await apiSilent.get<IBUResponse[]>(`BusinessUnit?Name=${bu}`, {
    headers: { 'X-Page-Number': `${page}`, 'X-Page-Size': limit },
  });

  return {
    data,
    count: parseInt(headers['x-total-count']),
    limit: parseInt(headers['x-page-size']),
    page: parseInt(headers['x-current-page']) - 1,
    pages: parseInt(headers['x-total-pages']),
  };
};

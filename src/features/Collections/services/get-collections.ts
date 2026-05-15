import {
  CollectionResponse,
  GetCollectionsContent,
} from '@/features/Collections/types/collections';

import { api } from '@lib/axios';

type GetRequestsHeaders = {
  page: number | undefined;
  limit: number | undefined;
  CronStatus: string | null;
  Code: string | null;
  WorInsDocNumber: string | null;
};

export async function GetCollections({
  limit,
  page,
  Code,
  CronStatus,
  WorInsDocNumber,
}: GetRequestsHeaders): Promise<GetCollectionsContent> {
  const { data, headers } = await api.get<CollectionResponse[]>(
    '/CronoanalysisRequest/collect',
    {
      headers: { 'X-Page-Number': `${page ?? 1}`, 'X-Page-Size': limit },
      params: {
        CronStatus,
        Code,
        WorInsDocNumber,
      },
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

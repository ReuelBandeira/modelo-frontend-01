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
  SortOrder: string;
  OrderBy: string;
  CronId: number | null;
};

export async function GetCronoanalysis({
  limit,
  page,
  Code,
  CronStatus,
  WorInsDocNumber,
  SortOrder,
  OrderBy,
  CronId,
}: GetRequestsHeaders): Promise<GetCollectionsContent> {
  const { data, headers } = await api.get<CollectionResponse[]>(
    '/CronoanalysisRequest',
    {
      headers: { 'X-Page-Number': `${page ?? 1}`, 'X-Page-Size': limit },
      params: {
        CronStatus,
        Code,
        WorInsDocNumber,
        SortOrder,
        OrderBy,
        CronId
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

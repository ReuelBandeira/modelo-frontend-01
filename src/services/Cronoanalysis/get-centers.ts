import { apiSilent } from '@/lib/axios';
import {
  FilialResponse,
  GetFilialContent,
} from '@/features/Filials/types/filials';

export type GetCentersParam = {
  page: number | undefined;
  limit: number | undefined;
  name: string;
  status?: boolean;
};

export async function GetCentersInCrono({
  page,
  limit,
  name,
  status
}: GetCentersParam): Promise<GetFilialContent> {
  const { data, headers } = await apiSilent.get<FilialResponse[]>(
    '/CronoanalysisRequest/center',
    {
      params: { Name: name, Status: status },
      headers: { 'X-Page-Number': `${page ?? 1}`, 'X-Page-Size': limit },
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

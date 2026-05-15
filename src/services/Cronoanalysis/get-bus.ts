import { apiSilent } from '@/lib/axios';
import { BuResponse, GetBuContent } from '@/interfaces/Cronoanalysis/IBus';

export type GetBusParam = {
  page: number | undefined;
  limit: number | undefined;
  name: string;
  status?: boolean;
};

export async function GetBusInCrono({
  page,
  limit,
  name,
  status
}: GetBusParam): Promise<GetBuContent> {
  const { data, headers } = await apiSilent.get<BuResponse[]>(
    '/CronoanalysisRequest/BusinessUnit',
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

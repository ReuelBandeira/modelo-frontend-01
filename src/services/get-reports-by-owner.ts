import { CronOwnerResponse, GetReportsByOwnerContent } from '@/@types/reports/chronoanalysis-by-owner';
import { api } from '@lib/axios';

type GetReportsOwnerHeaders = {
  page: number | undefined;
  limit: number | undefined;
  CronOwnerId: number | undefined;
  CronStatus: number | undefined;
  CenId: number | undefined;
  DateStart: string | null;
  DateEnd: string | null;

  temp?: string;
};

export async function GetReportsByOwner({
  limit,
  page,
  CronOwnerId,
  CronStatus,
  CenId,
  DateStart,
  DateEnd,
  temp
}: GetReportsOwnerHeaders): Promise<GetReportsByOwnerContent> {
  console.log(temp);
  const { data, headers } = await api.get<CronOwnerResponse[]>(
    '/CronoanalysisRequest/FilterByOwner',
    {
      headers: { 'X-Page-Number': `${page ?? 1}`, 'X-Page-Size': limit },
      params: {
        CronOwnerId,
        CronStatus,
        CenId,
        DateStart,
        DateEnd,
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

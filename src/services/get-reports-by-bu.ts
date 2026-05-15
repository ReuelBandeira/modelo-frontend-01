import { CronBuResponse, GetReportsByBuContent } from '@/@types/reports/chronoanalysis-by-bu';
import { api } from '@lib/axios';

type GetReportsBuHeaders = {
  page: number | undefined;
  limit: number | undefined;
  BusId: number | undefined;
  CenId: number | undefined;
  DateStart: string | null;
  DateEnd: string | null;

  temp?: string;
};

export async function GetReportsByBu({
  limit,
  page,
  CenId,
  BusId,
  DateStart,
  DateEnd,
  temp
}: GetReportsBuHeaders): Promise<GetReportsByBuContent> {
  console.log(temp); 
  const { data, headers } = await api.get<CronBuResponse[]>(
    '/CronoanalysisRequest/FilterByBU',
    {
      headers: { 'X-Page-Number': `${page ?? 1}`, 'X-Page-Size': limit },
      params: {
        BusId,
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

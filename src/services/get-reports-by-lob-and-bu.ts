import { CronLobBuResponse, GetReportsByLobBuContent } from '@/@types/reports/chronoanalysis-by-lob-and-bu';
import { api } from '@lib/axios';

type GetReportsLobBuHeaders = {
  page: number | undefined;
  limit: number | undefined;
  BusId: number | undefined;
  CenId: number | undefined;
  DateStart: string | null;
  DateEnd: string | null;
};

export async function GetReportsByLobBu({
  limit,
  page,
  BusId,
  CenId,
  DateStart,
  DateEnd,
}: GetReportsLobBuHeaders): Promise<GetReportsByLobBuContent> {
  const { data, headers } = await api.get<CronLobBuResponse[]>(
    '/CronoanalysisRequest/FilterLobAndBu',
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

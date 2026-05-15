import { IDashboard } from '@/interfaces/Dashboard/IDashboard';
import { api } from '@lib/axios';

type GetDashboardHeaders = {
  CenId: number | undefined;
  DateStart: string | null;
  DateEnd: string | null;
};

export async function GetDashboard({
  CenId,
  DateStart,
  DateEnd,
}: GetDashboardHeaders) {
  const { data } = await api.get<IDashboard>(
    '/CronoanalysisRequest/Dashboard',
    {
      params: {
        CenId,
        DateStart,
        DateEnd,
      },
    }
  );

  return data;
}

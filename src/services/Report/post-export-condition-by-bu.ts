import { api } from '@lib/axios';

type PostExportByBUParams = {
  busId: number;
  cenId: number;
  dateStart: string;
  dateEnd: string;
  language: 'pt' | 'en';
};

export async function postExportReportConditionByBu({
  busId,
  cenId,
  dateEnd,
  dateStart,
  language,
}: PostExportByBUParams) {
  const response = await api.post<Blob>(
    '/CronoanalysisRequest/export/ConditionByBU',
    {
      busId,
      cenId,
      dateEnd,
      dateStart,
      language,
    },
    {
      responseType: 'blob',
    }
  );

  return response.data;
}

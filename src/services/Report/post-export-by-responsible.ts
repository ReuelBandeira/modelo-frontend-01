import { api } from '@lib/axios';

type PostExportByBUParams = {
  cronStatus: number;
  cenId: number;
  cronOwnerId: number;
  dateStart: string;
  dateEnd: string;
  language: 'pt' | 'en';
};

export async function postExportReportByResponsible({
  cronStatus,
  cenId,
  cronOwnerId,
  dateEnd,
  dateStart,
  language
}: PostExportByBUParams) {
  const response = await api.post<Blob>(
    '/CronoanalysisRequest/export/ByResponsaible',
    {
      cronStatus,
      cenId,
      cronOwnerId,
      dateEnd,
      dateStart,
      language
    },
    {
      responseType: 'blob',
    }
  );

  return response.data;
}

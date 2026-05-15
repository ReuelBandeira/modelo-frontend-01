import { api } from '@lib/axios';

type PostExportByBUParams = {
  dataLob: number;
  cenId: number;
  dateStart: string;
  dateEnd: string;
  language: 'pt' | 'en';
};

export async function postExportReportLobByCondition({
  dataLob,
  cenId,
  dateEnd,
  dateStart,
  language,
}: PostExportByBUParams) {
  const response = await api.post<Blob>(
    '/CronoanalysisRequest/export/LobByCondition',
    {
      dataLob,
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

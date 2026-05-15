import { api } from '@/lib/axios';

type GetRequestParam = {
  cronId: number;
};

export async function GetCronRecollect({ cronId }: GetRequestParam) {
  const response = await api.get<any>(
    `CronoanalysisRequest/Recollect/${cronId}`
  );

  return response.data;
}


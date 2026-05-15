import { api } from '@/lib/axios';

type GetRequestParam = {
  cronId: number;
};

export async function GetWorkCollect({ cronId }: GetRequestParam) {
  const response = await api.get<any>(
    `/WorkInstruction/${cronId}/work-collect`
  );

  return response.data;
}

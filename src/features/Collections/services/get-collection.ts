import { GetRequestContent } from '@/features/Requests/types/requests';

import { api } from '@/lib/axios';

type GetRequestParam = {
  id: number;
};

export async function GetCollection({ id }: GetRequestParam) {
  const response = await api.get<GetRequestContent>(
    `/CronoanalysisRequest/collect/${id}`
  );

  return response.data;
}

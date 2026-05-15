import { GetRequestContent } from '@/features/Requests/types/requests';

import { api } from '@/lib/axios';

type GetRequestParam = {
  id: number;
};

export async function GetRequest({ id }: GetRequestParam) {
  const response = await api.get<GetRequestContent>(
    `/CronoanalysisRequest/${id}`
  );

  return response.data;
}

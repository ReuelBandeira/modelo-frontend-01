import { api } from '@/lib/axios';

type CreateCollectResponse = {
  message: string;
};

type GetCreateCollectionParam = {
  id: number;
};

export async function GetCreateCollection({ id }: GetCreateCollectionParam) {
  const response = await api.get<CreateCollectResponse>(
    `/CronoanalysisRequest/Collect/${id}`
  );

  return response.data;
}

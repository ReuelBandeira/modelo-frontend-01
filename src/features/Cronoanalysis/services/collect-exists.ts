import { apiSilent } from '@/lib/axios';

type CollectExistsParam = {
  id: number;
};

export async function GetCollectExists({ id }: CollectExistsParam) {
  const response = await apiSilent.get<boolean>(`/CronoanalysisRequest/Exist/${id}`);

  return response.data;
}

import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';

import { api } from '@/lib/axios';

type GetRequestParam = {
  id: number;
};

export async function GetCronoanalysi({ id }: GetRequestParam) {
  const response = await api.get<GetCronoanalysisContent>(
    `/CronoanalysisRequest/${id}`
  );

  return response.data;
}

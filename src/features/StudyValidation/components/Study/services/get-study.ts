import { StudyResponse } from '@/features/StudyValidation/components/Study/types/study';

import { api } from '@/lib/axios';

type GetRequestParam = {
  id: number;
};

export async function GetStudy({ id }: GetRequestParam) {
  const response = await api.get<StudyResponse>(
    `/CronoanalysisRequest/Study/${id}`
  );

  return response.data;
}

import { api } from '@/lib/axios';

type GetRequestParam = {
  cronId: number;
};

export async function GetCronReview({ cronId }: GetRequestParam) {
  const response = await api.get<any>(
    `CronoanalysisRequest/Validate/Study/${cronId}`
  );

  return response.data;
}


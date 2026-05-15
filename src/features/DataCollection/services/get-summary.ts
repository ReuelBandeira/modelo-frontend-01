import { api } from '@/lib/axios';
import { GetSummaryResponse } from '../types/dataCollections';

type GetSummaryParam = {
  id: number;
};

export async function getSummary({ id }: GetSummaryParam) {
  const response = await api.get<GetSummaryResponse>(
    `DataCollectionSummary/${id}`
  );

  return response.data;
}

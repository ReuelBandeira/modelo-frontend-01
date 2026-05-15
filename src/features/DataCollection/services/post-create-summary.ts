import { apiSilent } from '@lib/axios';
import { MessageResponse } from '../types/dataCollections';

type PostSummaryParam = {
  id: number;
};

export async function postCreateSummary({ id }: PostSummaryParam) {
  try {
    const response = await apiSilent.post<MessageResponse>(
      `/DataCollectionSummary?dataCronId=${id}`
    );
    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || error.message || 'Unknown error'
    );
  }
}

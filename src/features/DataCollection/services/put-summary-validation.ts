import { api } from '@lib/axios';
import { MessageResponse } from '../types/dataCollections';

type PutSummaryValidationParam = {
  id: number;
};

export async function putSummaryValidation({
  id,
}: PutSummaryValidationParam) {
  const response = await api.put<MessageResponse>(
    `/DataCollectionSummary?dataCronId=${id}`
  );

  return response.data;
}

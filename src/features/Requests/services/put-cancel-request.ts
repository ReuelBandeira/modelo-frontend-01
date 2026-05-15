import { PutCancelRequestContent } from '../types/requests';

import { api } from '@/lib/axios';

type PutCancelRequestProps = {
  cronId: number;
  cronDescription: string;
};

export async function putCancelRequest({
  cronId,
  cronDescription,
}: PutCancelRequestProps) {
  const response = await api.put<PutCancelRequestContent>(
    `/CronoanalysisRequest/cancelled?id=${cronId}`,
    {
      cronStudyDescription: cronDescription,
    }
  );

  return response.data;
}

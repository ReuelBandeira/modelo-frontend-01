import { RequestResponse } from '@/features/Requests/types/requests';

import { api } from '@lib/axios';

type PutRequestData = {
  cronId: number;
  cronUserId: number;
  cronDeadLine: string;
};

export async function putCollection({
  cronId,
  cronUserId,
  cronDeadLine,
}: PutRequestData) {
  const response = await api.put<RequestResponse>(
    `/CronoanalysisRequest/collect/${cronId}`,
    {
      cronUserId,
      cronDeadLine,
    }
  );

  return response.data;
}

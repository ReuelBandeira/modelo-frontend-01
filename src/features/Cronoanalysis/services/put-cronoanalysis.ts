import { RequestResponse } from '@/features/Requests/types/requests';
import { api } from '@/lib/axios';

type PutObsoleteData = {
  id: number;
};

export async function putObsolete({ id }: PutObsoleteData) {
  const response = await api.put<RequestResponse>(`/CronoanalysisRequest/obsolete/${id}`);
  return response.data;
}

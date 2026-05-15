import { api } from '@lib/axios';

type ItemRequest = {
  id: number;
};

export async function deleteChronoanalysisStudyItem({ id }: ItemRequest) {
  const response = await api.delete(
    `/AvNavOperation/delete?id=${id}`
  );

  return response.data;
}

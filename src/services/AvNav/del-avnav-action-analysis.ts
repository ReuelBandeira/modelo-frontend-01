import { api } from '@lib/axios';

type ItemRequest = {
  id: number;
};

export async function deleteActionStudyChronoanaly({ id }: ItemRequest) {
  const response = await api.delete(
    `/AvNavAction/delete?id=${id}`
  );

  return response.data;
}

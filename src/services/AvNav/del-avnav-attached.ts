import { api } from '@lib/axios';

type ItemRequest = {
  actionId: number;
};

export async function deleteActionAttached({ actionId }: ItemRequest) {
  const response = await api.delete(
    `/AvNavAction/delete/attached?actionId=${actionId}`
  );

  return response.data;
}

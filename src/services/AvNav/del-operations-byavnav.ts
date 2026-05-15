import { api } from '@lib/axios';

type ItemRequest = {
  Avnavid: number;
};

export async function deleteOperationByAvnav({ Avnavid }: ItemRequest) {
  const response = await api.delete(
    `/AvNavStudy/operations/${Avnavid}`
  );

  return response.data;
}

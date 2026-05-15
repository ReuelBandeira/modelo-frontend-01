import { api } from '@lib/axios';

type DeleteVideoRequest = {

  avnavId: number;
};

export async function deleteVideo({avnavId}:DeleteVideoRequest) {
  const response = await api.delete(
    `/AvNavStudy/delete`,
    {
      params: {avnavId}
    }
  );

  return response.data;
}

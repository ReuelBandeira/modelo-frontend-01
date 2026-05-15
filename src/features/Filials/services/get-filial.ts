import { FilialResponse } from '../types/filials';

import { api } from '@/lib/axios';

type GetFilialParam = {
  id: number;
};

export async function GetFilial({ id }: GetFilialParam) {
  const response = await api.get<FilialResponse>(`/Center/${id}`);

  return response.data;
}

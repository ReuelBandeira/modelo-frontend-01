import {
  FilialResponse,
  GetFilialContent,
} from '@features/Filials/types/filials';

import { api } from '@/lib/axios';

export async function GetFilials(): Promise<GetFilialContent> {
  const { data } = await api.get<FilialResponse[]>('/Center');
  return {
    data,
    count: 0,
    limit: 0,
    page: 0,
    pages: 0,
  };
}

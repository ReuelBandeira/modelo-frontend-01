import { api } from '@/lib/axios';
import { ResponsibleResponse } from '../types/responsibles';

type GetResponsibleParam = {
  id: number;
};

export async function GetResponsible({ id }: GetResponsibleParam) {
  const response = await api.get<ResponsibleResponse>(`/UserKeycloak/${id}`);

  return response.data;
}

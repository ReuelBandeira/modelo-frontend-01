import { api } from '@/lib/axios';
import { ResponsibleResponse } from '../types/responsibles';

type GetResponsibleParam = {
  keyUsePreferredUsername: string;
};

export async function GetResponsibleMe({
  keyUsePreferredUsername,
}: GetResponsibleParam) {
  const response = await api.get<ResponsibleResponse>(`/UserKeycloak/me`, {
    params: { keyUsePreferredUsername },
  });

  return response.data;
}

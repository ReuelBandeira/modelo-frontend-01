import { TurnResponse } from '../types/turns';

import { api } from '@/lib/axios';

type GetTurnParam = {
    id: number;
}

export async function GetTurn({ id }: GetTurnParam) {
  const response = await api.get<TurnResponse>(`/Shift/${id}`);

  return response.data;
}
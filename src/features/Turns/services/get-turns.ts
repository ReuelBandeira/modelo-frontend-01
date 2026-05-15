import { TurnResponse } from '../types/turns';

import { api } from '@/lib/axios';

export async function GetTurns(): Promise<TurnResponse[]> {
  const response = await api.get<TurnResponse[]>('/Shift'); 
  return response.data;
}

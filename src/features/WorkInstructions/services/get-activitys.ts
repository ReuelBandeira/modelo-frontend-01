import { api } from '@lib/axios';
import { ActivityResponse } from '../types/activitys';

export async function getActivitys() {
  const response = await api.get<ActivityResponse[]>(`/Activity`);

  return response.data;
}

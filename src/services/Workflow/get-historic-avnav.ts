import { api } from '@/lib/axios';

export interface AVNAVHistoricResponse {
  avnavId: number;
  workId: number;
  workName: string;
  cronReview: string;
  userResponsible: string;
  createdAt: string;
}

export async function GetAVNAVHistoric(cronId: number): Promise<AVNAVHistoricResponse[]> {
  const { data } = await api.get<AVNAVHistoricResponse[]>(
    `AvNavStudy/historic/${cronId}`
  );

  return data;
}

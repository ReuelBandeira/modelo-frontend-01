import { api } from '@/lib/axios';

export interface BGOResponse {
  workId: number;
  workName: string;
  workCronTime1: number;
  workCronTime2: number;
  percentage1: number;
  percentage2: number;
  isAvnav: boolean | null;
  isBottleneck: boolean;
}

export async function GetBGO(cronId: number): Promise<BGOResponse[]> {
  const { data } = await api.get<BGOResponse[]>(
    `CronoanalysisRequest/gbo/${cronId}`
  );

  return data;
}

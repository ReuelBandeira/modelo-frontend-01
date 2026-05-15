import { api } from '@/lib/axios';

interface GetAvnavIdsParams {
  cronId: number | string;
  workId: number | string;
}

export interface AvnavResponse {
  id: number;
  videoUrl: string;
  fileName: string;
  cronId: number;
  workId: number;
  status: number;
  step: number;
  maskType:number;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
  cronoanalysisRequest: any;
  workInstruction: any;
}

export const GetAvnavIds = async ({ cronId, workId }: GetAvnavIdsParams): Promise<AvnavResponse> => {
  try {
    const { data } = await api.get<AvnavResponse>(
      `/AvNavStudy/${cronId}/${workId}`
    );
    return data;
  } catch (err) {
    console.error('Erro ao buscar Avnav IDs:', err);
    throw err;
  }
};

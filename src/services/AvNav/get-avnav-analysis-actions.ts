import { api } from '@/lib/axios';

export interface IActionStudyChronoanaly {
  id: number;
  studyItemId: number;
  description: string;
  responsibleId: number;
  deadLine: string;
  createdAt: string;
  updatedAt?: string | null;
  deletedAt?: string | null;
}

type GetActionStudyChronoanalyProps = {
  studyItemId?: number;
};

export const GetActionStudyChronoanaly = async ({
  studyItemId,
}: GetActionStudyChronoanalyProps) => {
  try {
    if (!!studyItemId && studyItemId !== undefined) {
      const response = await api.get<IActionStudyChronoanaly[]>(
        `/AvNavAction?studyItemId=${studyItemId}`
      );
      const [data] = response.data;
      return data ?? null;
    }

    return null;
  } catch (e) {
    console.error('Erro ao buscar ação de estudo cronanálise:', e);
    return null;
  }
};

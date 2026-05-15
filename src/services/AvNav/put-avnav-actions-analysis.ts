import { api } from '@/lib/axios';

type UpdateActionStudyChronoanalyRequest = {
  id: number;
  studyItemId: number;
  description: string;
  responsibleId: number;
  deadLine: string; 
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string | null;
};

export async function updateActionStudyChronoanaly({
  id,
  studyItemId,
  description,
  responsibleId,
  deadLine,
  createdAt,
  updatedAt,
  deletedAt,
}: UpdateActionStudyChronoanalyRequest) {
  const response = await api.patch(
    `/AvNavAction`,
    {
      id,
      studyItemId,
      description,
      responsibleId,
      deadLine,
      createdAt,
      updatedAt,
      deletedAt,
    },
    {
      params: { id }, 
    }
  );

  return response.data;
}

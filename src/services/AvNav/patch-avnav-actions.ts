import { api } from '@lib/axios';

type UpdateActionStudyChronoanalyRequest = {
  id: number; 
  responsibleId: number;
  deadLine: string;
  description: string;
  // justification: string;
};

export async function updateActionStudyChronoanaly({
  id,
  responsibleId,
  deadLine,
  description,
  // justification,
}: UpdateActionStudyChronoanalyRequest) {
  const response = await api.patch(`/AvNavAction`, {
    responsibleId,
    deadLine,
    description,
    // justification,
  }, {
    params: { id },
  });

  return response.data;
}

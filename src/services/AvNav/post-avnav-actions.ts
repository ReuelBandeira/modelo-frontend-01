import { api } from '@lib/axios';

type SaveActionStudyChronoanalyRequest = {
  studyItemId: number;
  description: string;
  responsibleId: number;
  deadLine: string;
};

export async function saveActionStudyChronoanaly({
  studyItemId,
  description,
  responsibleId,
  deadLine,
}: SaveActionStudyChronoanalyRequest) {
  const response = await api.post(`/AvNavAction`, {
    studyItemId,
    description,
    responsibleId,
    deadLine,
  });

  return response.data;
}

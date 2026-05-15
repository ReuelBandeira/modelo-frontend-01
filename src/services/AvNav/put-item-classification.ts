import { api } from '@lib/axios';

type UpdateChronoanalysisStudyItemRequest = {
  id: number;
  studyId: number;
  typeOperation: string;
  classification: number;
  workArea: number;
  description: string;
  startTime: string;
  endTime: string;
  totalTime: string;
};

export async function updateChronoanalysisStudyItem({
  id,
  studyId,
  typeOperation,
  classification,
  workArea,
  description,
  startTime,
  endTime,
  totalTime,
}: UpdateChronoanalysisStudyItemRequest) {
  const response = await api.put(`/AvNavOperation`, {
    studyId,
    typeOperation,
    classification,
    workArea,
    description,
    startTime,
    endTime,
    totalTime,
  }, {
    params: { id }, 
  });

  return response.data;
}

import { api } from '@lib/axios';

type SaveChronoanalysisStudyItemRequest = {
  studyId: number;
  typeOperation: string;
  classification: number;
  workArea: number;
  description: string;
  startTime: string;
  endTime: string;
  totalTime: string;
};

export async function saveChronoanalysisStudyItem({
  studyId,
  typeOperation,
  classification,
  workArea,
  description,
  startTime,
  endTime,
  totalTime,
}: SaveChronoanalysisStudyItemRequest) {
  const response = await api.post(`/AvNavOperation`, {
    studyId,
    typeOperation,
    classification,
    workArea,
    description,
    startTime,
    endTime,
    totalTime,
  });

  return response.data;
}

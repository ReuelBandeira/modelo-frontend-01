import { api } from '@lib/axios';

type SaveCronoanalysisRecollectRequest = {
  userId: number;
  description: string;
  deadLine: string;
  workstations: number[];
  studyReview: number, 
  idOrigin: number;
  owner?:number
};

export async function saveCronoanalysisRecollect({
  userId,
  description,
  deadLine,
  workstations,
  studyReview,
  idOrigin,
  owner
}: SaveCronoanalysisRecollectRequest) {
  const response = await api.post(
    '/CronoanalysisRequest/Recollect',
    {
      userId,
      description,
      deadLine,
      workstations,
      studyReview,
      idOrigin,
      owner
    }
  );

  return response.data;
}

import { api } from '@lib/axios';
import { WorkInstruction } from '@/features/Requests/types/workinstructions';

type PutDataCollectionData = {
  id: number;
  CronStudyConducted: string;
  CronTurnId: string;
  CronStudyReview: string;
  WorkInstructions: WorkInstruction[];
};

export async function PutDataCollection({
  id,
  CronStudyConducted,
  CronTurnId,
  CronStudyReview,
  WorkInstructions,
}: PutDataCollectionData) {

  const response = await api.put(
    `/CronoanalysisRequest/collect/${id}`,
    {
      CronStudyConducted,
      CronTurnId,
      CronStudyReview,
      WorkInstructions,
    }
  );
  return response.data;
}
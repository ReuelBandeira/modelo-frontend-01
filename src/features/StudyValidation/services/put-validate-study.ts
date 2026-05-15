import { MessageResponse } from '@/features/DataCollection/types/dataCollections';

import { api } from '@lib/axios';

type PutRequestData = {
  cronId: number;
  status: number;
  cronStudyDescription?: string;
  cronAwareAmplitude?: boolean;
  cronAwareLob?: boolean;
  cronUserId?: number;
  cronDeadLine?: string;
};

export async function putValidateStudy({ cronId, status, cronStudyDescription, cronAwareAmplitude, cronAwareLob, cronUserId, cronDeadLine }: PutRequestData) {
  const response = await api.put<MessageResponse>(
    `CronoanalysisRequest/ValidateStudy`,
    {
      cronId,
      status,
      cronStudyDescription,
      cronAwareAmplitude,
      cronAwareLob,
      cronUserId,
      cronDeadLine
    }
  );

  return response;
}
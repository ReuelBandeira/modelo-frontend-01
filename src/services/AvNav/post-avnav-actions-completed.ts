import { api } from '@lib/axios';

type CompleteActionStudyChronoanalyRequest = {
  ActionId: number;
  AvNavId: number;
  justification: string;
  attached?: File | null;
  fileName?: string;
};

export async function completeActionStudyChronoanaly({
  ActionId,
  AvNavId,
  justification,
  attached,
  fileName,
}: CompleteActionStudyChronoanalyRequest) {

  const formData = new FormData();

  formData.append('ActionId', String(ActionId));
  formData.append('AvNavId', String(AvNavId));
  formData.append('justification', justification);
  formData.append('fileName', String(fileName));

  if (attached) {
    formData.append('attached', attached);
  }

  const response = await api.post(
    `/AvNavAction/completed`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );

  return response.data;
}

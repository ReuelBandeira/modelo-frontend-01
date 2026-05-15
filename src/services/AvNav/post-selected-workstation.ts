import { api } from '@lib/axios';

type SaveStep0Request = {
  videoUrl: string;
  fileName: string;
  cronId: number;
  workId: number;
  step: number;
};

export async function selectedPost({ videoUrl, fileName, cronId, workId, step }: SaveStep0Request) {
  const response = await api.post(`/AvNavStudy`, {
    videoUrl,
    fileName,
    cronId,
    workId,
    step,
  });

  return response.data;
}

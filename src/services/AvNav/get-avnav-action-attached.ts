import { api } from '@/lib/axios';

export const GetActionStudyAttached = async <T = any>(
  studyId: number
): Promise<T> => {
  const { data } = await api.get<T>(
    `/AvNavAction/attached-url/${studyId}`
  );

  return data;
};

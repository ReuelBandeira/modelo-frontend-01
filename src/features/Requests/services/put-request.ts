import { RequestResponse } from '@/features/Requests/types/requests';
import { api } from '@lib/axios';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

type PutRequestData = {
  cronId: number;
  cronUserId: number;
  cronDeadLine: string;
  cronDescription: string;
};

export async function putRequest({
  cronId,
  cronUserId,
  cronDeadLine,
  cronDescription,
}: PutRequestData) {
  const formattedDeadline = dayjs(cronDeadLine).utc().toISOString();
  const response = await api.put<RequestResponse>(
    `/CronoanalysisRequest/${cronId}`,
    {
      cronUserId,
      cronDeadLine: formattedDeadline,
      cronDescription,
    }
  );

  return response.data;
}

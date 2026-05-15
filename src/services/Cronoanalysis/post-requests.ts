// import { PostRequestContent } from '@/features/Requests/types/requests';
import { PostRequestContent } from '@/interfaces/Cronoanalysis/IRequest';
import { api } from '@lib/axios';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

type PostRequest = {
  cronBusinessUnitId: number;
  cronProductId: number;
  cronWorkstationId: number;
  cronUserId: number;
  cronDeadLine: string;
  cronDescription: string;
};

export async function postRequest({
  cronBusinessUnitId,
  cronProductId,
  cronWorkstationId,
  cronUserId,
  cronDeadLine,
  cronDescription
}: PostRequest) {
  const formattedDeadline = dayjs(cronDeadLine).utc().toISOString();
  const response = await api.post<PostRequestContent>('/CronoanalysisRequest', {
    cronCenterId: cronBusinessUnitId,
    cronProductId,
    cronWorkstationId,
    cronUserId,
    cronDeadLine: formattedDeadline,
    cronDescription,
  });

  return response.data;
}

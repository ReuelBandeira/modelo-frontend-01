import {
  IAvnavListData,
  IAvnavListResponse,
} from '@/interfaces/AvNav/IAvnavList';
import { api } from '@/lib/axios';

type GetAvnavsProps = {
  page: number | undefined;
  limit: number | undefined;
  Status?: number;
  CronId?: number;
  AvNavId?: number;
  WorkInsDocNumber?: string;
};

export const GetAvnavs = async ({
  limit,
  page,
  Status,
  CronId,
  AvNavId,
  WorkInsDocNumber,
}: GetAvnavsProps): Promise<IAvnavListData> => {
  const params: Record<string, string | number> = {};

  if (Status) params.Status = Status;
  if (CronId) params.CronId = CronId;
  if (AvNavId) params.AvNavId = AvNavId;
  if (WorkInsDocNumber) params.WorkInsDocNumber = WorkInsDocNumber;

  const { data, headers } = await api.get<IAvnavListResponse[]>(
    '/AvNavStudy',
    {
      params,
      headers: {
        'X-Page-Number': `${page ?? 1}`,
        'X-Page-Size': limit,
      },
    }
  );

  return {
    data,
    count: parseInt(headers['x-total-count']),
    limit: parseInt(headers['x-page-size']),
    page: parseInt(headers['x-current-page']) - 1,
    pages: parseInt(headers['x-total-pages']),
  };
};

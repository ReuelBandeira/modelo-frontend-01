import {
  GetResponsibleContent,
  ResponsibleResponse,
} from '@features/Responsibles/types/responsibles';

import { apiSilent } from '@/lib/axios';

export type GetResponsiblesParam = {
  page: number | undefined;
  limit: number | undefined;
  name: string;
};

export async function GetResponsibles({ page, limit, name }: GetResponsiblesParam): Promise<GetResponsibleContent> {
  const { data, headers } = await apiSilent.get<ResponsibleResponse[]>(
    '/UserKeycloak',
    {
      params: { keyUseName: name },
      headers: { 'X-Page-Number': `${page ?? 1}`, 'X-Page-Size': limit },
    }
  );

  return {
    data,
    count: parseInt(headers['x-total-count']),
    limit: parseInt(headers['x-page-size']),
    page: parseInt(headers['x-current-page']) - 1,
    pages: parseInt(headers['x-total-pages']),
  };
}

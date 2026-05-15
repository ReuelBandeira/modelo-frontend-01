import { GetProductContent, ProductResponse } from '@/features/Products/types/products';

import { apiSilent } from '@lib/axios';

export type GetProductsByBuParam = {
  page: number | undefined;
  limit: number | undefined;
  name?: string;
  busId?: string;
  proId?: string;
};

export const GetProductsByBU = async ({
  limit,
  page,
  name = '',
  busId = '',
  proId = '',
}: GetProductsByBuParam): Promise<GetProductContent> => {
  const { data, headers } = await apiSilent.get<ProductResponse[]>(
    `BusinessUnit/products?Name=${name}&BusId=${busId}&ProId=${proId}`,
    {
      headers: { 'X-Page-Number': `${page}`, 'X-Page-Size': limit },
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

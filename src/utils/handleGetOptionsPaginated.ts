import { ContentResponse } from '@/@types/content-response';

interface GetOptionsProps<P, R> {
  pageParam: number;
  fetchOptions: (args: P) => Promise<ContentResponse<R>>;
  params: P;
}

export async function handleGetOptions<P, R>({
  pageParam,
  fetchOptions,
  params,
}: GetOptionsProps<P, R>) {
  const response = await fetchOptions(params);

  return {
    data: response.data,
    nextPage: response.pages > response.page + 1 ? pageParam + 1 : undefined,
    totalPages: response.pages,
  };
}

export type ContentResponse<T> = {
  data: T[];
  count: number;
  limit: number;
  page: number;
  pages: number;
};

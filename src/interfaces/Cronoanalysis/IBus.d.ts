export interface BuResponse {
  busId: number;
  busAcronym: string;
  busName: string;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
}

export type GetBuContent = {
  data: BuResponse[];
  count: number;
  limit: number;
  page: number;
  pages: number;
};

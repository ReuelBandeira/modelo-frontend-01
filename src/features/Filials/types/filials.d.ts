export interface FilialResponse {
  cenId: number;
  cenName: string;
  cenStatus: boolean;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
}

export type GetFilialContent = {
  data: FilialResponse[];
  count: number;
  limit: number;
  page: number;
  pages: number;
};

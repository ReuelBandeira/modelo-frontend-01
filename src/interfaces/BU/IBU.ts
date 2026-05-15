export interface IBUResponse {
  busId: number;
  busAcronym: string;
  busName: string;
  busStatus: boolean;
}

export interface IBUContent {
  data: IBUResponse[];
  count: number;
  limit: number;
  page: number;
  pages: number;
}
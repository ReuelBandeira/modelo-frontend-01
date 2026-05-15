export interface TurnResponse {
  shiId: number;
  shiName: string;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
}

// export type GetTurnContent = {
//   data: FilialResponse[];
//   count: number;
//   limit: number;
//   page: number;
//   pages: number;
// };

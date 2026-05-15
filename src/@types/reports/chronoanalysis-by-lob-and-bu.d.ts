export type GetReportsByLobBuContent = {
   data: CronLobBuResponse[];
   count: number;
   limit: number;
   page: number;
   pages: number;
};
  
export interface CronLobBuResponse {
   cronId: number;
   cronLob: number;
   dataStandardTime: number;
   busName: string;
};
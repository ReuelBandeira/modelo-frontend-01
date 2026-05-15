export type GetReportsByOwnerContent = {
   data: CronOwnerResponse[];
   count: number;
   limit: number;
   page: number;
   pages: number;
};
  
export interface CronOwnerResponse {
   cronId: number;
   cronLob: number;
   cronProduct: string;
   workInstructionNumber: string;
   cronRevisionVersion: number;
   cronStudyReview: string;
   cronDeadLine: string;
   cronStatus: number;
   ownerName: string;
};
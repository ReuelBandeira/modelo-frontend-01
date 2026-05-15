export type GetReportsByBuContent = {
  data: CronBuResponse[];
  count: number;
  limit: number;
  page: number;
  pages: number;
};

export interface CronBuResponse {
  cronId: number;
  cronLob: number;
  countBU: number;
  cronProduct: string;
  busName: string;
  workInstructionNumber: string;
  cronRevisionVersion: number;
  cronStudyReview: string;
  cronStatus: number;
};
export type GetReportsByLobContent = {
    data: CronLobResponse[];
    count: number;
    limit: number;
    page: number;
    pages: number;
 };
   
 export interface CronLobResponse {
    cronId: number;
    cronLob: number;
    cronProduct: string;
    workInstructionNumber: string;
    cronRevisionVersion: number;
    cronStudyReview: string;
    cronStatus: number;
 };
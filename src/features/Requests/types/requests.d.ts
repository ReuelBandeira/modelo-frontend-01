export interface RequestResponse {
  cronId: number;
  cronProduct: string;
  cronLob: number;
  workInstructionNumber: number;
  workInstructionDoc: number;
  cronStudyReview: string;
  cronUserId: number;
  cronOwnerId: number;
  cronStatus: number;
  cronStatusCollect: number;
  createdAt: string;
  cronDeadLine: string;
  owner: number;
}

export type GetRequestsContent = {
  data: RequestResponse[];
  count: number;
  limit: number;
  page: number;
  pages: number;
};

export type GetRequestContent = {
  cronId: number;
  cronCenterId: number;
  cronProductId: number;
  cronWorkstationId: number;
  cronStudyConducted: string;
  cronStudyReview: string;
  cronStudyVersion: string;
  worInsDocNumber: string;
  worInsReviewNumber: number;
  cronRevisionVersion: number;
  cronTurnId: number;
  cronUserId: number;
  cronStatusCollect: number;
  cronStatus: number;
  cronStudyDescription: string;
  cronDeadLine: string;
  createdAt: string;
  workInstructions: WorkInstruction[];
};

export type PostRequestContent = {
  cronCenterId: number;
  cronProductId: number;
  cronWorkstationId: number; //TODO: Renomear para cronConfigWorkInstructionId
  cronUserId: number;
  cronDeadLine: string;
};

export type PutCancelRequestContent = {
  cronDescription: string;
};

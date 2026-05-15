export interface CollectionResponse {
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

export type GetCollectionsContent = {
  data: CollectionResponse[];
  count: number;
  limit: number;
  page: number;
  pages: number;
};

export type GetCollectionContent = {
  cronId: number;
  cronBusinessUnitId: number;
  cronProductId: number;
  cronWorkstationId: number;
  cronStudyConducted: string;
  cronStudyReview: string;
  cronStudyVersion: string;
  cronRevisionVersion: number;
  cronTurnId: number;
  cronUserId: number;
  cronStatusCollect: number;
  cronStatus: number;
  cronDescription: string;
  cronDeadLine: string;
  createdAt: string;
  workInstructions: WorkInstruction[];
};

export type PostCollectionContent = {
  cronBusinessUnitId: number;
  cronProductId: number;
  cronWorkstationId: number; //TODO: Renomear para cronConfigWorkInstructionId
  cronUserId: number;
  cronDeadLine: string;
};

export type PutCancelCollectionContent = {
  cronDescription: string;
};

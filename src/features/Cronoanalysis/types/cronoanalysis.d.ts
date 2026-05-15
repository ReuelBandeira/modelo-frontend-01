import { FilialResponse } from "@/features/Filials/types/filials";
import { ProductResponse } from "@/features/Products/types/products";
import { ResponsibleResponse } from "@/features/Responsibles/types/responsibles";
import { TurnResponse } from "@/features/Turns/types/turns";

export interface CronoanalysisResponse {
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

  CronLob: string;
  CronId: string;
  Code: string;
  WorInsDocNumber: string;
  WorkInstructionNumber: string;
  CronstudyReview: string;
  CronDeadline: string;
}

export type GetCronoanalysissContent = {
  data: CronoanalysisResponse[];
  count: number;
  limit: number;
  page: number;
  pages: number;
};

export type GetCronoanalysisContent = {
  cronId: number;
  cronIdOrigin?: number;
  cronCenterId: number;
  cronProductId: number;
  cronWorkstationId: number;
  cronStudyConducted: string;
  cronStudyReview: string;
  cronStudyVersion: string;
  worInsDocNumber: string;
  worInsReviewNumber: number;
  workStandardTime: number;
  worTotalLinerHc: number;
  workHcLine: number;
  cronRevisionVersion: number;
  cronTurnId: number;
  cronUserId: number;
  cronStatusCollect: number;
  cronStatus: number;
  cronStudyDescription: string;
  cronDeadLine: string;
  cronDescription: string;
  createdAt: string;
  workInstructions: WorkInstruction[];
  approver: any;
  owner: ResponsibleResponse;
  user: ResponsibleResponse;
  cronDateApproval: string;

  center: FilialResponse;
  product: ProductResponse;
  shift: TurnResponse;
  user: ResponsibleResponse;
};

export type PostCronoanalysisContent = {
  cronBusinessUnitId: number;
  cronProductId: number;
  cronWorkstationId: number; //TODO: Renomear para cronConfigWorkInstructionId
  cronUserId: number;
  cronDeadLine: string;
};

export type PutCancelCronoanalysisContent = {
  cronDescription: string;
};

// export type Samples = {
//   id: string;
//   samId: number;
//   samValue: number | null;
// };

// export type WorkInstruction = {
//   workId: number;
//   workAcronym: string;
//   workName: string;
//   workMaximum: string;
//   workMinimum: string;
//   workDesvPad: string;
//   workAverage: string;
//   workAmplitude: string;
//   workDescription: string;
//   workOperatorRegistration: string;
//   workOperatorName: string;
//   samples: Samples[];

//   workHc: string;
//   workFrequency: string;
//   workEfficiency: string;
//   workEs: string;
//   workYield: number;

//   workAverageTime: string;
//   workNormalizedTime: string;
//   workYs: string;
//   workUph: string;
//   workStandardTime: string;

//   worTotalLinerHc: number;
//   workHcAreakit: number;
//   workHcLine: number;
//   workHcLineSupply: number;
//   workHcMonitor: number;
//   workHcSupport: number;
// };

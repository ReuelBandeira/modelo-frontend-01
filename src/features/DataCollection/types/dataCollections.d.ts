export interface Sample {
  SamId: string;
  Value: number | null;
}
export interface InstrWorkstation {
  workId: string;
  workAcronym: string;
  workName: string;
  OperatorCod: number | null;
  OperatorName: string;
  Description: string | null;
  Samples: Sample[];
}

export interface DataCollectionResponse {
  id: string;
  idRequest: string;
  CronWorkInstructionId: string;
  CronRevisionVersoion: string;
  CronStudyConducted: number | null;
  CronTurnId: string;
  CronTurnName: string;
  CronStudyReview: string;
  InstrWorkstations: InstrWorkstation[];
}

export type GetDataCollectionContent = {
  data: ProductResponse[];
};

export type GetSummaryResponse = {
  dataId: number;
  dataWorkSupport: number;
  dataWorkMonitor: number;
  dataWorkHcLineSupply: number;
  dataWorkAreaKit: number;
  dataWorkLineHC: number;
  dataCronId: number;
  dataUph: number;
  dataAmountlHc: number;
  dataUpph: number;
  dataStandardTime: number;
  dataBottleneck: number;
  dataWorkBottleneck: string;
  dataLob: number;
  dataTotalTime: number;
  dataAmountWorkstations: number;
};

export type MessageResponse = {
  message: string;
};

export interface IDataCollect {
  workId: number;
  workAcronym: string;
  workName: string;
  workMaximum: number;
  workMinimum: number;
  workDesvPad: number;
  workAverage: number;
  workAmplitude: number;
  createdAt: string;
  updatedAt: string | null;
  workCollecId: number;
  workDescription: string;
  workOperatorRegistration: string;
  workOperatorName: string;
  workAverageTime: number;
  worTotalLinerHc: number;
  workHcLine: number;
  workHcMonitor: number;
  workHcSupport: number;
  workHcLineSupply: number;
  workHcAreakit: number;
  workFrequency: number;
  workFrequencyProduct: number;
  workEfficiency: number;
  workEs: number;
  workYield: number;
  workYs: number;
  workNormalizedTime: number;
  workUph: number;
  workStandardTime: number;
  cronoanalysisRequestDto: any | null;
  samples: Array<{
    id: string;
    samId: number;
    samValue: number | null;
  }>;
}

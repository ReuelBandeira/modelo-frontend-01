export type Samples = {
  id: string;
  samId: number;
  samValue: number | null;
};

export type WorkInstruction = {
  workId: number;
  workAcronym: string;
  workName: string;
  workMaximum: string;
  workMinimum: string;
  workDesvPad: string;
  workAverage: string;
  workAmplitude: string;
  workDescription: string;
  workOperatorRegistration: string;
  workOperatorName: string;
  samples: Samples[];

  workHc: string;
  workFrequency: string;
  workEfficiency: string;
  workEs: string;
  workYield: number;

  workAverageTime: string;
  workNormalizedTime: string;
  workYs: string;
  workUph: string;
  workStandardTime: string;
};

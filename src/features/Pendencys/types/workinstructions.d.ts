export type Samples = {
  sanId: number;
  sanValue: number | null;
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
  samples: Samples[]
};

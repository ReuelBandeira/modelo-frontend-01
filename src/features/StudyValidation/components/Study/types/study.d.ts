import { GetCronoanalysisContent } from '@features/Cronoanalysis/types/cronoanalysis';

type DispersalSampleData = {
  sample: number;
}

export type DispersalData = {
  name: string;
  lic: number;
  lsc: number;
  sample: DispersalSampleData[];
}
export interface StudyResponse {
  busName: string;
  cronProduct: string;
  worInsDocNumber: number;
  worInsReviewNumber: number;
  userName: string;
  cronDescription: string;
  cronDeadLine: string;

  // Como deveriam vir na resposta
  dataWorkSupport: number;
  dataWorkMonitor: number;
  dataWorkHcLineSupply: number;
  dataWorkLineHC: number;
  dataWorkAreaKit: number;

  dataWorkBottleneck: string;

  dataUph: number;
  dataAmountlHc: number;
  dataUpph: number;
  dataStandardTime: number;
  dataBottleneck: number;
  dataLob: number;
  amountWorkstation: number;
  totalTime: number;
  mediaTime: number;
  listStandardTime: number[];
  createdAt: string;
  cronStatusCollect: number;
  listDispersal: DispersalData[];
  cronoanalysisRequestDto?: GetCronoanalysisContent;
  listAmplitudes?: any;
  listDesvPads?: any;
  listInefficiency?: any;
}

export type TChartDatum = {
  name: string;
  value: number;
};

export interface ILegendDistributionChart {
  avLabel: string;
  avValue: string;
  avValueTime: string;
  avValueTimePercentage: string;
  navLabel: string;
  navValue: string;
  navValueTime: string;
  navValueTimePercentage: string;
  wasteLabel: string;
  wasteValue: string;
  wasteValueTime: string;
  wasteValuePercentage: string
}

export interface ILegendWorkZoneChart {
  cLabel: string;
  cValue: string;
  dLabel: string;
  dValue: string;
}

export interface IStudyItemSummaryResponse {
  addsValue: string;             
  doesNotAddValue: string;        
  waste: string;                  
  totalTime: string;             
  distributionChart: TChartDatum[];
  dataAnalysis: any[];  
  legendDistributionChart: ILegendDistributionChart;
  workZoneChart: TChartDatum[];       
  legendWorkZoneChart: ILegendWorkZoneChart;
  wasteCount: number;
}
export interface IUsersSummaryResponse {
  keyUseId: number;
  keyUseName: string;
}

export type IUsersSummaryList = IUsersSummaryResponse[];

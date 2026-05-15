export interface IAvnavListResponse {
  id: number;
  videoUrl: string;
  fileName?: string;
  videoDuration?: number;
  videoSizeBytes: number;
  cronId: number;
  workId: number;
  status: string; 
  maskType: number;
  createdById: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
  actionsCompletedCount: number;
  actionsTotalCount: number;

  configWorkInstruction: {
    worInsId: number;
    worInsDocNumber: string;
    worInsReviewNumber: number;
  };

  dataAnalysis: {
    addsValue: string;
    doesNotAddValue: string;
    waste: string;
    totalTime: string;

    distributionChart: {
      name: string;
      value: string;
    }[];

    legendDistributionChart: {
      avLabel: string;
      avValue: string;
      navLabel: string;
      navValue: string;
      wasteLabel: string;
      wasteValue: string;
    };

    workZoneChart: {
      name: string;
      value: string;
    }[];

    legendWorkZoneChart: {
      aLabel: string;
      aValue: string;
      aaLabel: string;
      aaValue: string;
    };

    wasteCount: number;
  };

  cronoanalysisRequest: {
    dataLob: number;
  };

  workInstruction: {
    workId: number;
    workAcronym: string;
    workName: string;
    createdAt: string;
    updatedAt: string | null;
    workCollecId: number;
    workOperatorName: string;
    workStandardTime: number;
    samples: any[];
    cronoanalysisRequest: any;
  };
}
export interface IAvnavListData {
  data: IAvnavListResponse[];
  count: number;
  limit: number;
  page: number;
  pages: number;
}

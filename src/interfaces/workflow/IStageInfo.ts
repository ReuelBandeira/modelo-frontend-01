export interface IStageInfo {
  stageId: number;
  stageName: string;
  stageOrder: number;
  role: {
    roleId: number;
    roleName: string;
    roleStatus: boolean;
  };
  isReproved?: boolean;
}

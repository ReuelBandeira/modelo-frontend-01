import { IStageInfo } from './IStageInfo';
import { IStatusInfo } from './IStatusInfo';

export interface IWorkflowStep {
  actionsWorkflowId: number;
  actionsWorkflowDescription?: any;
  actionsWorkflowUserId: string;
  actionsWorkflowCreatedAt: string;
  workflowType?: string;
  module: {
    moduleId: number;
    moduleName: string;
    moduleStatus: boolean;
  };
  workflow: {
    workId: number;
    workName: string;
  };
  action: {
    actionId: number;
    actionName: string;
    actionStatus: boolean;
  };
  stageStatus: {
    stageStatusWorkflowId: number;
    stage: IStageInfo;
    status: IStatusInfo;
  };
  nextStage?: IStageInfo;
}

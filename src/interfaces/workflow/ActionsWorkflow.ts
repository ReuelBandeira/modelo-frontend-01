export interface Role {
  roleId: number;
  roleName: string;
  roleStatus: boolean;
}

export interface Stage {
  stageId: number;
  stageName: string;
  stageOrder: number;
  role: Role;
}

export interface Status {
  statusId: number;
  statusName: string;
  statusStatus: boolean;
}

export interface StageStatus {
  stageStatusWorkflowId: number;
  stage: Stage;
  status: Status;
}

export interface Module {
  moduleId: number;
  moduleName: string;
  moduleStatus: boolean;
}

export interface Workflow {
  workId: number;
  workName: string;
}

export interface Action {
  actionId: number;
  actionName: string;
  actionStatus: boolean;
}

export interface ActionsWorkflow {
  actionsWorkflowId: number;
  actionsWorkflowUserId: string;
  actionsWorkflowCreatedAt: string;
  module: Module;
  workflow: Workflow;
  action: Action;
  stageStatus: StageStatus;
  nextStage: Stage;
}

export type AllActionsWorkflowTypes =
  | Role
  | Stage
  | Status
  | StageStatus
  | Module
  | Workflow
  | Action
  | ActionsWorkflow;

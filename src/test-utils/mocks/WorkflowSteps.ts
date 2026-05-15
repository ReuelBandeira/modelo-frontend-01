// src/mocks/workflowSteps.mock.ts

import { IWorkflowStep } from '@/interfaces/workflow/IWorkflowStep';

export const mockWorkflowSteps: IWorkflowStep[] = [
  {
    actionsWorkflowId: 1,
    actionsWorkflowUserId: 'Elian Batista',
    actionsWorkflowCreatedAt: '2025-08-28T10:00:00Z',
    module: { moduleId: 1, moduleName: 'Cronoanálise', moduleStatus: true },
    workflow: { workId: 101, workName: 'Análise de Produto X' },
    action: {
      actionId: 1,
      actionName: 'Solicitar Cronoanálise',
      actionStatus: true,
    },
    stageStatus: {
      stageStatusWorkflowId: 201,
      stage: {
        stageId: 1,
        stageName: 'Coleta de Dados',
        stageOrder: 1,
        role: { roleId: 1, roleName: 'Analista', roleStatus: true },
        isReproved: false,
      },
      status: { statusId: 1, statusName: 'Pendente', statusStatus: true },
    },
  },
  {
    actionsWorkflowId: 2,
    actionsWorkflowUserId: 'John Doe',
    actionsWorkflowCreatedAt: '2025-08-29T14:30:00Z',
    module: { moduleId: 1, moduleName: 'Cronoanálise', moduleStatus: true },
    workflow: { workId: 101, workName: 'Análise de Produto X' },
    action: { actionId: 2, actionName: 'Iniciar Coleta', actionStatus: true },
    stageStatus: {
      stageStatusWorkflowId: 202,
      stage: {
        stageId: 2,
        stageName: 'Em Coleta',
        stageOrder: 2,
        role: { roleId: 1, roleName: 'Analista', roleStatus: true },
        isReproved: false,
      },
      status: { statusId: 2, statusName: 'Em Andamento', statusStatus: true },
    },
  },
  {
    actionsWorkflowId: 3,
    actionsWorkflowUserId: 'Jane Smith',
    actionsWorkflowCreatedAt: '2025-08-30T09:00:00Z',
    module: { moduleId: 1, moduleName: 'Cronoanálise', moduleStatus: true },
    workflow: { workId: 101, workName: 'Análise de Produto X' },
    action: { actionId: 3, actionName: 'Validar Estudo', actionStatus: true },
    stageStatus: {
      stageStatusWorkflowId: 203,
      stage: {
        stageId: 3,
        stageName: 'Aprovado',
        stageOrder: 3,
        role: { roleId: 2, roleName: 'Gerente', roleStatus: true },
        isReproved: false,
      },
      status: { statusId: 3, statusName: 'Finalizado', statusStatus: true },
    },
  },
];

export const mockReprovedStep: IWorkflowStep = {
  actionsWorkflowId: 4,
  actionsWorkflowUserId: 'Jane Smith',
  actionsWorkflowCreatedAt: '2025-08-31T11:00:00Z',
  module: { moduleId: 1, moduleName: 'Cronoanálise', moduleStatus: true },
  workflow: { workId: 102, workName: 'Análise de Produto Y' },
  action: { actionId: 4, actionName: 'Validar Estudo', actionStatus: true },
  stageStatus: {
    stageStatusWorkflowId: 204,
    stage: {
      stageId: 2,
      stageName: 'Em Coleta',
      stageOrder: 3,
      role: { roleId: 2, roleName: 'Gerente', roleStatus: true },
      isReproved: true,
    },
    status: { statusId: 4, statusName: 'Rejeitado', statusStatus: true },
  },
};

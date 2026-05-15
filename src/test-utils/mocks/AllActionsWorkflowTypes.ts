import { ActionsWorkflow } from '@/interfaces/workflow/ActionsWorkflow';

export const mockDataActionsWorkflow: Array<{ data: ActionsWorkflow }> = [
  {
    data: {
      actionsWorkflowId: 1,
      actionsWorkflowUserId: 'user-uuid-123',
      actionsWorkflowCreatedAt: '2025-08-01T10:30:00Z',
      module: {
        moduleId: 10,
        moduleName: 'Módulo de Aprovação',
        moduleStatus: true,
      },
      workflow: {
        workId: 20,
        workName: 'Workflow de Solicitação',
      },
      action: {
        actionId: 30,
        actionName: 'Aprovar',
        actionStatus: true,
      },
      stageStatus: {
        stageStatusWorkflowId: 40,
        stage: {
          stageId: 50,
          stageName: 'Análise Técnica',
          stageOrder: 1,
          role: {
            roleId: 60,
            roleName: 'Técnico',
            roleStatus: true,
          },
        },
        status: {
          statusId: 70,
          statusName: 'Pendente',
          statusStatus: true,
        },
      },
      nextStage: {
        stageId: 80,
        stageName: 'Validação Final',
        stageOrder: 2,
        role: {
          roleId: 90,
          roleName: 'Gerente',
          roleStatus: true,
        },
      },
    },
  },
];

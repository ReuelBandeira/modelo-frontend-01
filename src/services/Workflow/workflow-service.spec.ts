
import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { getActionsWorkFlow } from './WorkflowService';
import { api } from '@/lib/axios';
import type { AllActionsWorkflowTypes } from '@/interfaces/workflow/ActionsWorkflow';
import { mockDataActionsWorkflow } from '@/test-utils/mocks/AllActionsWorkflowTypes';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (url: string) => Promise<{
      status: number;
      data: Array<{ data: AllActionsWorkflowTypes }>;
    }>,
  },
}));

describe('getActionsWorkFlow service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados do workflow se a resposta for válida', async () => {
    (api.get as Mock).mockResolvedValue({
      status: 200,
      data: mockDataActionsWorkflow,
    });

    const result = await getActionsWorkFlow(1, 2, 3);

    expect(api.get).toHaveBeenCalledWith('/Workflow/all-action-workflow/1/2/3');
    expect(result).toEqual(mockDataActionsWorkflow);
  });

  it('deve retornar um array vazio se a resposta não for um array', async () => {
    (api.get as Mock).mockResolvedValue({
      status: 200,
      data: {},
    });

    const result = await getActionsWorkFlow(1, 2, 3);

    expect(result).toEqual([]);
  });

  it('deve retornar um array vazio em caso de erro', async () => {
    (api.get as Mock).mockRejectedValue(new Error('Erro de API'));

    const result = await getActionsWorkFlow(1, 2, 3);

    expect(result).toEqual([]);
  });
});

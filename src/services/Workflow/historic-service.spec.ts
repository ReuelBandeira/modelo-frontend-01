
import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { getActionsHistoric } from './HistoricService';
import { apiWorkflow } from '@/lib/axios';
import type { AllActionsWorkflowTypes } from '@/interfaces/workflow/ActionsWorkflow';
import { mockDataActionsWorkflow } from '@/test-utils/mocks/AllActionsWorkflowTypes';

vi.mock('@/lib/axios', () => ({
  apiWorkflow: {
    get: vi.fn() as unknown as (url: string) => Promise<{
      status: number;
      data: Array<{ data: AllActionsWorkflowTypes }>;
    }>,
  },
}));

describe('getActionsHistoric service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados do histórico se a resposta for válida', async () => {

    (apiWorkflow.get as Mock).mockResolvedValue({
      status: 200,
      data: mockDataActionsWorkflow,
    });

    const result = await getActionsHistoric(1, 2, 3);

    expect(apiWorkflow.get).toHaveBeenCalledWith(
      '/ActionsWorkflow/all-action-workflow/1/2/3'
    );
    expect(result).toEqual(mockDataActionsWorkflow);
  });

  it('deve retornar um array vazio se a resposta não for um array', async () => {
    (apiWorkflow.get as Mock).mockResolvedValue({
      status: 200,
      data: {},
    });

    const result = await getActionsHistoric(1, 2, 3);

    expect(result).toEqual([]);
  });

  it('deve retornar um array vazio em caso de erro', async () => {
    (apiWorkflow.get as Mock).mockRejectedValue(new Error('API Error'));

    const result = await getActionsHistoric(1, 2, 3);

    expect(result).toEqual([]);
  });
});

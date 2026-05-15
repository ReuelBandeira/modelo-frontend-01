import { api } from '@/lib/axios';
import { AllActionsWorkflowTypes } from '../../interfaces/workflow/ActionsWorkflow';

export const getActionsWorkFlow = async (
  moduleId: number,
  workflowId: number,
  internalRegister: number
): Promise<Array<{ data: AllActionsWorkflowTypes }>> => {
  try {
    const response = await api.get(
      `/Workflow/all-action-workflow/${moduleId}/${workflowId}/${internalRegister}`
    );
    if (response.status === 200 && Array.isArray(response.data)) {
      return response.data;
    }
    console.error('Unexpected response format:', response);
    return [];
  } catch (error) {
    console.error('Error fetching actions workflow:', error);
    return [];
  }
};

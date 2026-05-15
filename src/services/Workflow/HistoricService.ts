import { apiWorkflow } from '@/lib/axios';
import { AllActionsWorkflowTypes } from '../../interfaces/workflow/ActionsWorkflow';

export const getActionsHistoric = async (
  moduleId: number,
  workflowId: number,
  internalRegister: number
): Promise<Array<{ data: AllActionsWorkflowTypes }>> => {
  try {
    const response = await apiWorkflow.get(
      `/ActionsWorkflow/all-action-workflow/${moduleId}/${workflowId}/${internalRegister}`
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

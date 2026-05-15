import { ActivityResponse } from '@features/WorkInstructions/types/activitys';

export const mockDataActivityResponse: ActivityResponse[] = [
  {
    activityId: 1,
    activityName: 'Montagem de Peça',
    activityStatus: true,
  },
  {
    activityId: 2,
    activityName: 'Inspeção Final',
    activityStatus: false,
  },
  {
    activityId: 3,
    activityName: 'Embalagem',
    activityStatus: true,
  },
];

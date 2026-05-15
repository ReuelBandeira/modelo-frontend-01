import { filterDashboardSchema } from './FilterDashboard';
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';

dayjs.extend(isSameOrAfter);

describe('filterDashboardSchema', () => {
  it('deve aceitar se endDate for igual a startDate', async () => {
    const date = '2024-08-05';

    const valid = {
      center: 1,
      startDate: date,
      endDate: date,
    };

    await expect(filterDashboardSchema.validate(valid)).resolves.toBeTruthy();
  });
});

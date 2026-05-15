import { useSearchParams } from 'react-router-dom';
import * as yup from 'yup';

export function useCronoanalysisParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const parsePage = (value: string | null) =>
    yup
      .number()
      .transform((val) => {
        if (Number.isNaN(val)) return undefined;
        const converted = Number(val);

        return converted > 0 ? converted : 1;
      })
      .validateSync(value ?? 1);

  const parseLimit = (value: string | null) =>
    yup
      .number()
      .transform((val) => {
        if (Number.isNaN(val)) return undefined;
        const converted = Number(val);

        if (converted <= 10) return 10;
        if (converted <= 15) return 15;
        if (converted <= 20) return 20;
        if (converted <= 25) return 25;
        return 10;
      })
      .validateSync(value ?? 10);

  return {
    page: parsePage(searchParams.get('page')),
    limit: parseLimit(searchParams.get('limit')),
    reqStatus: searchParams.get('CronStatus'),
    reqCode: searchParams.get('Code'),
    reqWorInsDocNumber: searchParams.get('WorInsDocNumber'),
    reqCronId: searchParams.get('CronId') ? Number(searchParams.get('CronId')) : null,
    reqSortOrder: searchParams.get('SortOrder') || 'Desc',
    reqOrderBy: searchParams.get('OrderBy') || 'cronId',
    setSearchParams,
  };
}

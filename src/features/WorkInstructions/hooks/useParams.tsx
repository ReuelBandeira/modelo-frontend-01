import { FilterEnum } from '@/features/WorkInstructions/Registers/enums/filter';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import * as yup from 'yup';

export function useParams() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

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

  const setSearchParams = (modifier: (prev: URLSearchParams) => URLSearchParams) => {
    const current = new URLSearchParams(location.search);
    const updated = modifier(current);

    navigate(
      {
        pathname: location.pathname,
        search: updated.toString(),
      },
      {
        replace: true,
        state: location.state,
      }
    );
  };

  return {
    page: parsePage(searchParams.get('page')),
    limit: parseLimit(searchParams.get('limit')),
    worInsProductCode: searchParams.get(FilterEnum.ProductValue) ?? undefined,
    worInsDocNumber: searchParams.get(FilterEnum.DocumentNumberValue) ?? undefined,
    worInsStatus: searchParams.get(FilterEnum.StatusValue) ?? undefined,
    setSearchParams,
  };
}

import { Button } from '@/components/UI';
import { Header } from '@/components/UI/Header';
import { QueryKeysEnum } from '@/features/WorkInstructions/enums/query-keys';
import {
  HeaderActionEnum,
  HeaderBreadcrumbEnum,
  HeaderTitleEnum,
} from '@/features/WorkInstructions/Form/enums';
import { useParams } from '@/features/WorkInstructions/hooks/useParams';
import { getWorkInstructions } from '@/features/WorkInstructions/services';
import { useAuthStore } from '@/store/auth';
import AddIcon from '@mui/icons-material/Add';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

export interface WorkInstructionRegistersHeaderProps {
  onCreate: () => void;
}

export function WorkInstructionRegistersHeader({ onCreate }: WorkInstructionRegistersHeaderProps) {
  const { hasRole } = useAuthStore();
  const { t } = useTranslation();

  const { page, limit, worInsProductCode, worInsDocNumber, worInsStatus } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: [QueryKeysEnum.List, page, limit, worInsProductCode, worInsDocNumber, worInsStatus],
    queryFn: () =>
      getWorkInstructions({ page, limit, worInsProductCode, worInsDocNumber, worInsStatus }),
  });

  return (
    <Header
      title={HeaderTitleEnum.List}
      breadcrumbs={[{ type: 'current', title: HeaderBreadcrumbEnum.Previous }]}
      actions={
        !isLoading && data && data.count > 0 && hasRole('workinstruction:create') ? (
          <Button type="button" startIcon={<AddIcon />} variant="contained" onClick={onCreate}>
            {t(HeaderActionEnum.Create)}
          </Button>
        ) : undefined
      }
    />
  );
}

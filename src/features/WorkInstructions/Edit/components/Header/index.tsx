import { Header } from '@/components/UI/Header';
import { Tag } from '@/components/UI/Tag';
import { DefaulStatusEnum } from '@/enums';
import {
  HeaderBreadcrumbEnum,
  HeaderTagEnum,
  HeaderTitleEnum,
} from '@/features/WorkInstructions/Form/enums';
import { WorkInstructionResponse } from '@/features/WorkInstructions/types/work-instruction';
import { Skeleton, Stack } from '@mui/material';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

export interface WorkInstructionHeaderProps {
  data: WorkInstructionResponse | undefined;
  isLoading: boolean;
}

export function WorkInstructionHeader({ data, isLoading }: WorkInstructionHeaderProps) {
  const { t, i18n } = useTranslation();
  return (
    <Header
      title={HeaderTitleEnum.Edit}
      breadcrumbs={[
        { type: 'nav', title: HeaderBreadcrumbEnum.Previous, href: '/work-instruction' },
        { type: 'current', title: HeaderTitleEnum.Edit },
      ]}
    >
      <Stack direction="row" spacing={1} marginTop={'1rem'}>
        {isLoading ? (
          <>
            <Skeleton animation="pulse" width={199} height={32} />
            <Skeleton animation="pulse" width={127} height={32} />
          </>
        ) : (
          <>
            <Tag
              $status={data?.worInsStatus ? DefaulStatusEnum.Enabled : DefaulStatusEnum.Disabled}
              $mode="default"
            >
              {t(data?.worInsStatus ? HeaderTagEnum.Active : HeaderTagEnum.Inactive)}
            </Tag>
            <Tag $status={DefaulStatusEnum.Disabled} $mode="default" $size="fit-content">
              {t('common.header.create')}:{' '}
              {data
                ? dayjs(data?.createdAt).format(
                    i18n.language == 'pt-BR' ? 'DD/MM/YYYY' : 'MM/DD/YYYY'
                  )
                : ''}
            </Tag>
          </>
        )}
      </Stack>
    </Header>
  );
}

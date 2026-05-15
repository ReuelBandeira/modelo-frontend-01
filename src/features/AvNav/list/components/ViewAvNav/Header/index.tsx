import { Badge } from '@/components/Badge';
import { Header } from '@/components/UI/Header';
import { Tag } from '@/components/UI/Tag';
import { AvNavStatusEnum } from '@/enums/status';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import i18n from '@/i18n';
import { Stack } from '@mui/material';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

export function CollectionsHeader({ result }: any) {
  const { t } = useTranslation();
  const navigate = useSafeNavigate();

  const STATUS_AVNAV: Record<AvNavStatusEnum, string> = {
    [AvNavStatusEnum.Draft]: t('avnav.status.draft'),
    [AvNavStatusEnum.InProgress]: t('avnav.status.inProgress'),
    [AvNavStatusEnum.Completed]: t('avnav.status.completed'),
    [AvNavStatusEnum.Canceled]: t('avnav.status.cancelled'),
    [AvNavStatusEnum.Obsolete]: t('avnav.status.obsolete'),
  } as const;

    const avNavStatusMap: Record<number, AvNavStatusEnum> = {
    1: AvNavStatusEnum.Draft,
    2: AvNavStatusEnum.InProgress,
    3: AvNavStatusEnum.Completed,
    4: AvNavStatusEnum.Canceled,
    5: AvNavStatusEnum.Obsolete,
  };

  const avNavStatus = avNavStatusMap[result?.status];


  return (
    <>
      <Header
        title={t('avnav.view.header.breadcrumbs')}
        breadcrumbs={[
          {
            type: 'nav',
            title: `AV/NAVs`,
            href: '#',
            onClick: () => navigate(-1),
          },
          { type: 'current', title: t('avnav.view.header.breadcrumbs') },
        ]}
      >
        <Stack direction="row" spacing={1} marginTop={'1rem'} marginBottom={'-1rem'}>
          <Tag $status={avNavStatus} $mode="avnav">
            {STATUS_AVNAV[result?.status as unknown as AvNavStatusEnum]}
          </Tag>
          <Badge
            color="#0bc549"
            textColor="#1f1f1f"
            text={`${t('avnav.view.header.post')}: ${result?.workInstruction?.workName}`}
          />
          <Badge
            color="#5D5D5D"
            text={`${t('common.header.dateCreate')}: ${dayjs(result?.createdAt).format(i18n.language == 'pt-BR' ? 'DD/MM/YYYY' : 'MM/DD/YYYY')}`}
          />
        </Stack>
      </Header>
    </>
  );
}

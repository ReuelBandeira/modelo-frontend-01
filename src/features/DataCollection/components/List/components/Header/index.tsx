import { Badge } from '@/components/Badge';
import { Header } from '@/components/UI/Header';
import { Tag } from '@/components/UI/Tag';
import { SidebarCronoAnalysisEnum } from '@/enums/sidebar';
import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';
import { HeaderEnum } from '@/features/DataCollection/enums/header';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { useStatus } from '@/hooks/useStatus';
import { Stack } from '@mui/material';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

type DataCollectionHeaderProps = {
  req: GetCronoanalysisContent;
};

export function DataCollectionHeader({ req }: DataCollectionHeaderProps) {
  const { t, i18n } = useTranslation();
  const navigate = useSafeNavigate();
  const location = useLocation();
  const { STATUS_CRONO } = useStatus();

  const previousPath = location.state?.previousPath || 'cronoanalysis/list';

  const titleBreadcrumbs =
    previousPath === 'cronoanalysis/list'
      ? `${t(HeaderEnum.Project)}`
      : `${t(SidebarCronoAnalysisEnum.Pending)}`;

  return (
    <Header
      title={t(HeaderEnum.Title)}
      breadcrumbs={[
        { type: 'nav', title: `${titleBreadcrumbs}`, href: '#', onClick: () => navigate(-1) },
        { type: 'current', title: `${t(HeaderEnum.Title)}` },
      ]}
    >
      <Stack direction="row" spacing={1} marginTop={'1rem'} marginBottom={'-1rem'}>
        <Tag $status={req.cronStatus} $mode="collection">
          {STATUS_CRONO[req.cronStatus]}
        </Tag>
        <Tag $mode="default" $size="fit-content">
          {`ID:${req.cronId}  Rev.${req.cronStudyReview}`}
        </Tag>
        <Badge
          color="#5D5D5D"
          text={`${t('common.header.dateCreate')}: ${dayjs(req.createdAt).format(i18n.language == 'pt-BR' ? 'DD/MM/YYYY' : 'MM/DD/YYYY')}`}
        />
        <Badge color="#5D5D5D" text={`${t('common.header.center')}: ${req.center.cenName}`} />
      </Stack>
    </Header>
  );
}

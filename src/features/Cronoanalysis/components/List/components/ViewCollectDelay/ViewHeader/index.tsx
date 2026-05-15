import { HeaderCommon } from '@/components/HeaderCommon';
import { Header } from '@/components/UI/Header';
import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { HeaderEnum } from '@/features/DataCollection/enums/header';
import { SidebarCronoAnalysisEnum } from '@/enums/sidebar';

type Props = {
  cronoReq: GetCronoanalysisContent;
};

export function ViewCollectDelayHeader({ cronoReq }: Props) {
  const { t } = useTranslation();
  const navigate = useSafeNavigate();
  const location = useLocation();

  const previousPath = location.state?.previousPath || 'cronoanalysis/list';
  
  const titleBreadcrumbs =
    previousPath === 'cronoanalysis/list'
      ? `${t(HeaderEnum.Project)}`
      : `${t(SidebarCronoAnalysisEnum.Pending)}`;

  return (
    cronoReq && (
      <Header
        title={t('collect.header.viewTitle')}
        breadcrumbs={[
          {
            type: 'nav',
            title: `${titleBreadcrumbs}`,
            href: '#',
            onClick: () => navigate(-1),
          },
          { type: 'current', title: t('collect.cards.dataCollect.title') },
        ]}
      >
        <Box mt={2}>
          <HeaderCommon data={cronoReq} />
        </Box>
      </Header>
    )
  );
}

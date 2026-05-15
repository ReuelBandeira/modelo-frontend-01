import { Stack } from '@mui/material';
import dayjs from 'dayjs';

import { Header } from '@/components/UI/Header';

import { Tag } from '@/components/UI/Tag';

import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';
import { useTranslation } from 'react-i18next';
import { HeaderStudyEnum } from '@/features/StudyValidation/enums/headers';
import { HeaderEnum } from '@/features/DataCollection/enums/header';
import { useStatus } from '@/hooks/useStatus';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { useLocation } from 'react-router-dom';
import { SidebarCronoAnalysisEnum } from '@/enums/sidebar';

interface StudyValidationHeaderProps {
  dataCrono: GetCronoanalysisContent | undefined;
  isStudy: boolean;
}

export function StudyValidationHeader({ dataCrono, isStudy }: StudyValidationHeaderProps) {
  if (!dataCrono) return null;
  const { t, i18n } = useTranslation();
  const { STATUS_CRONO } = useStatus();
  const navigate = useSafeNavigate();
  const location = useLocation();

  const previousPath = location.state?.previousPath || 'cronoanalysis/list';
  
    const titleBreadcrumbs =
      previousPath === 'cronoanalysis/list'
        ? `${t(HeaderEnum.Project)}`
        : `${t(SidebarCronoAnalysisEnum.Pending)}`;
  
        
  return (
    <Header
      title={
        isStudy && dataCrono.cronStatus !== 3 && dataCrono.cronStatus !== 4 && dataCrono.cronStatus !== 9
          ? `${t(HeaderStudyEnum.Name)}`
          : dataCrono.cronStatus === 3 || dataCrono.cronStatus === 4 || dataCrono.cronStatus === 9
            ? `${t(HeaderStudyEnum.Name2)}`
            : `${t(HeaderEnum.SubProject)}`
      }
      breadcrumbs={[
        { type: 'nav', title: `${titleBreadcrumbs}`, href: '#', onClick: () => navigate(-1) },
        { type: 'current', title: `${t(HeaderStudyEnum.SubTitle)}` },
      ]}
    >
      {isStudy && dataCrono && (
        <Stack direction="row" spacing={1} marginTop={'1rem'}>
          <Tag $status={dataCrono.cronStatus} $mode="collection">
            {STATUS_CRONO[dataCrono.cronStatus ?? 0]}
          </Tag>
          {
           <Tag $mode="default" $size="fit-content">
            {`ID:${dataCrono.cronId}  Rev.${dataCrono.cronStudyReview}`}
          </Tag> 
          }
          <Tag $mode="default" $size="fit-content">
            {`${t('common.header.dateCreate')}: ${dayjs(dataCrono.createdAt).format(
              i18n.language == 'pt-BR' ? 'DD/MM/YYYY' : 'MM/DD/YYYY'
            )}`}
          </Tag>
          <Tag $mode="default" $size="fit-content">
            {`${t('common.header.center')}: ${dataCrono.center.cenName}`}
          </Tag>
        </Stack>
      )}
    </Header>
  );
}

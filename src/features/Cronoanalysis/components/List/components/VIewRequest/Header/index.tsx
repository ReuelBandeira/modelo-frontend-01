import { HeaderCommon } from '@/components/HeaderCommon';
import { Header } from '@/components/UI/Header';
import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';

type Props = {
  cronoReq: GetCronoanalysisContent;
};

export function EditRequestHeader({ cronoReq }: Props) {
  const { t } = useTranslation();
  const navigate = useSafeNavigate();
  return (
    cronoReq && (
      <Header
        title={t('requests.modals.title.view')}
        breadcrumbs={[
          { type: 'nav', title: t('collect.header.project'), href: '#', onClick: () => navigate(-1)},
          { type: 'current', title: t('requests.modals.title.view') },
        ]}
      >
        <Box mt={2}>
          <HeaderCommon data={cronoReq} />
        </Box>
      </Header>
    )
  );
}

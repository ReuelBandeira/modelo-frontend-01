import { HeaderCommon } from '@/components/HeaderCommon';
import { Header } from '@/components/UI/Header';
import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';
import { Box } from '@mui/material';

type Props = {
  cronoReq: GetCronoanalysisContent;
};

export function ViewCollectDelayHeader({ cronoReq }: Props) {
  return (
    cronoReq && (
      <Header
        title={'Visualizar dados da coleta'}
        breadcrumbs={[
          { type: 'nav', title: 'Cronoánalise', href: '/cronoanalysis/list' },
          { type: 'current', title: 'Dados da coleta' },
        ]}
      >
        <Box mt={2}>
          <HeaderCommon data={cronoReq} />
        </Box>
      </Header>
    )
  );
}

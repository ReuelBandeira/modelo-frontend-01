import { Box, Grid2, Stack, Typography, useTheme } from '@mui/material';
import { Card, ContentSubTitle, ContentTitle, ContentValue, ContentValueUph } from './styles';
import { useTranslation } from 'react-i18next';

type SummaryProps = {
  support: number;
  monitor: number;
  lineFiller: number;
  areaKit: number;
  totalLineHc: number;

  uph: number;
  amountHc: number;
  upph: number;
  stdTime: number;
  bottleneck: number;
  dataWorkBottleneck: string;
  dataAmountWorkstations: number;
  dataTotalTime: number;
  lob: number;
  mode: 'modal' | 'page';
};

export function SummaryCard({
  support,
  monitor,
  lineFiller,
  areaKit,
  totalLineHc,
  uph,
  upph,
  amountHc,
  bottleneck,
  dataWorkBottleneck,
  lob,
  mode,
  dataTotalTime,
  dataAmountWorkstations,
}: SummaryProps) {
  const { t } = useTranslation();
  const theme = useTheme();

    const { i18n } = useTranslation();
    const isPtBR = i18n.language === 'pt-BR' || i18n.language === 'pt';
    const decimalSeparator = isPtBR ? ',' : '.';
  
    const formattedValueBottleneck = bottleneck.toFixed(2).replace('.', decimalSeparator)

  const withBox = (
    <>
      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', gap: '1rem' }}>
        <div style={{ width: '100%' }}>
          <Card
            $mode={mode}
            $type="medium"
            style={{ backgroundColor: theme.palette.primary[500] }}
            // $tkBgColor="primary"
            // $tkBgValue="500"
          >
            <ContentTitle $mode={mode} $type="large">
              UPH
            </ContentTitle>
            <ContentValue $mode={mode} $type="large">
              {uph.toFixed(0)}
            </ContentValue>
          </Card>
        </div>

        <div style={{ width: '100%' }}>
          <Card
            $mode={mode}
            $type="medium"
            style={{ backgroundColor: theme.palette.primary[500] }}
            // $tkBgColor="primary"
            // $tkBgValue="500"
          >
            <ContentTitle $mode={mode} $type="large">
              UPPH
            </ContentTitle>
            <ContentValue $mode={mode} $type="large">
              {upph}
            </ContentValue>
          </Card>
        </div>
      </Box>

      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', gap: '1rem' }}>
        <div style={{ width: '100%' }}>
          <Card $mode={mode} $type="medium" style={{ backgroundColor: '#013183' }}>
            <ContentTitle $mode={mode} $type="large">
              {t('collect.modal.summaryModal.cards.totalPosts')}
            </ContentTitle>
            <ContentValue $mode={mode} $type="large">
              {dataAmountWorkstations}
            </ContentValue>
          </Card>
        </div>

        <div style={{ width: '100%' }}>
          <Card $mode={mode} $type="medium" style={{ backgroundColor: '#013183' }}>
            <ContentTitle $mode={mode} $type="large">
              {t('collect.modal.summaryModal.cards.totalOperatingTime')}
            </ContentTitle>
            <ContentValue $mode={mode} $type="large">
              {dataTotalTime.toFixed(2)}
            </ContentValue>
          </Card>
        </div>
      </Box>

      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', gap: '1rem' }}>
        <div style={{ width: '100%' }}>
          <Card
            $mode={mode}
            $type="large"
            style={{ background: '#5000BE' }}
            // $tkBgColor="moduleIcons"
            // $tkBgValue="iconNotification"
          >
            <ContentTitle $mode={mode} $type="large">
              BOTTLENECK(s)
            </ContentTitle>
            <ContentValue $fontSize="2.75rem" $mode={mode} $type="large">
              {bottleneck.toFixed(2)}
            </ContentValue>
            <ContentSubTitle $mode={mode} $type="large">
              {Number(dataWorkBottleneck) > 9
                ? `P${dataWorkBottleneck}`
                : `P0${dataWorkBottleneck}`}
            </ContentSubTitle>
          </Card>
        </div>

        <div style={{ width: '100%' }}>
          <Card $mode={mode} $type="large" $valueLOB={lob * 100}>
            <ContentTitle $mode={mode} $type="large">
              LOB
            </ContentTitle>
            <ContentValue $fontSize="4rem" $mode={mode} $type="large">
              {(lob * 100).toFixed(0)}%
            </ContentValue>
          </Card>
        </div>
      </Box>
    </>
  );

  const withGrid = (
    <Grid2 container spacing={{ lg: 1, xl: 2 }}>
      <Grid2 size={3}>
        <Card $mode={mode} $type="medium" style={{ backgroundColor: theme.palette.primary[500] }}>
          <ContentTitle $mode={mode} $type="large">
            UPH
          </ContentTitle>
          <ContentValue $mode={mode} $type="large">
            {uph.toFixed(0)}
          </ContentValue>
        </Card>
      </Grid2>

      <Grid2 size={3}>
        <Card $mode={mode} $type="medium" style={{ backgroundColor: theme.palette.primary[500] }}>
          <ContentTitle $mode={mode} $type="large">
            UPPH
          </ContentTitle>
          <ContentValue $mode={mode} $type="large">
            {upph}
          </ContentValue>
        </Card>
      </Grid2>

      <Grid2 size={3}>
        <Card $mode={mode} $type="medium" style={{ backgroundColor: '#013183' }}>
          <ContentTitle 
            $mode={mode}
            $type="large"
            style={{
              wordWrap: 'break-word',
              whiteSpace: 'pre-line',
              display: 'block',
              alignContent: 'center',
            }}
          >
            {t('collect.modal.summaryModal.cards.totalPosts')}
          </ContentTitle>
          <ContentValue $mode={mode} $type="large">
            {dataAmountWorkstations}
          </ContentValue>
        </Card>
      </Grid2>

      <Grid2 size={3}>
        <Card $mode={mode} $type="medium" style={{ backgroundColor: '#013183' }}>
          <ContentTitle 
            $mode={mode} 
            $type="large" 
            style={{
              wordWrap: 'break-word',
              whiteSpace: 'pre-line',
              display: 'block',
              alignContent: 'center',
            }}
          >
            {t('collect.modal.summaryModal.cards.totalOperatingTime')}
          </ContentTitle>
          <ContentValue $mode={mode} $type="large">
            {dataTotalTime.toFixed(2).replace('.', decimalSeparator)}
          </ContentValue>
        </Card>
      </Grid2>

      <Grid2 size={6}>
        <Card
          $mode={mode}
          $type="large"
          style={{ background: '#5000BE' }}
          // $tkBgColor="moduleIcons"
          // $tkBgValue="iconNotification"
        >
          <ContentTitle $mode={mode} $type="large">
            BOTTLENECK(s)
          </ContentTitle>
          <ContentValue $fontSize="2.75rem" $mode={mode} $type="large">
            {formattedValueBottleneck}
          </ContentValue>
          <ContentSubTitle $mode={mode} $type="large">
            {Number(dataWorkBottleneck) > 9 ? `P${dataWorkBottleneck}` : `P0${dataWorkBottleneck}`}
          </ContentSubTitle>
        </Card>
      </Grid2>

      <Grid2 size={6}>
        <Card $mode={mode} $type="large" $valueLOB={lob * 100}>
          <ContentTitle $mode={mode} $type="large">
            LOB
          </ContentTitle>
          <ContentValue $fontSize="4rem" $mode={mode} $type="large">
            {(lob * 100).toFixed(0)}%
          </ContentValue>
        </Card>
      </Grid2>
    </Grid2>
  );

  return (
    <Stack
      direction={'row'}
      // spacing={2}
      sx={{ marginBottom: '2rem', justifyContent: 'space-between', gap: '1.44rem' }}
    >
      <div style={{ width: mode === 'modal' ? '100%' : '24%' }}>
        <Typography
          variant="h4"
          sx={{ marginBottom: '1rem', color: theme.palette.table?.fontActive }}
        >
          {t('collect.modal.summaryModal.cards.subtitleOne')}
        </Typography>
        <Card $mode={mode} $type="small">
          <ContentTitle $mode={mode} $type="small">
            {t('collect.modal.summaryModal.cards.support')}
          </ContentTitle>
          <ContentValueUph $mode={mode} $type="small">
            {support}
          </ContentValueUph>
        </Card>
        <Card $mode={mode} $type="small">
          <ContentTitle $mode={mode} $type="small">
            {t('collect.modal.summaryModal.cards.monitor')}
          </ContentTitle>
          <ContentValueUph $mode={mode} $type="small">
            {monitor}
          </ContentValueUph>
        </Card>
        <Card $mode={mode} $type="small">
          <ContentTitle 
            $mode={mode} 
            $type="small"
            style={{
              wordWrap: 'break-word',
              whiteSpace: 'pre-line',
              display: 'block',
              alignContent: 'center',
            }}
          >
            {t('collect.modal.summaryModal.cards.lineFiller')}
          </ContentTitle>
          <ContentValueUph $mode={mode} $type="small">
            {lineFiller}
          </ContentValueUph>
        </Card>
        <Card $mode={mode} $type="small">
          <ContentTitle $mode={mode} $type="small">
            {t('collect.modal.summaryModal.cards.areaKit')}
          </ContentTitle>
          <ContentValueUph $mode={mode} $type="small">
            {areaKit}
          </ContentValueUph>
        </Card>
        <Card $mode={mode} $type="small">
          <ContentTitle 
            $mode={mode} 
            $type="small"
            style={{
              wordWrap: 'break-word',
              whiteSpace: 'pre-line',
              display: 'block',
              alignContent: 'center',
            }}
          >
            {t('collect.modal.summaryModal.cards.totalLineHc')}
          </ContentTitle>
          <ContentValueUph $mode={mode} $type="small">
            {totalLineHc}
          </ContentValueUph>
        </Card>
        <Card $mode={mode} $type="small">
          <ContentTitle $mode={mode} $type="small">
            {t('collect.modal.summaryModal.cards.totalHc')}
          </ContentTitle>
          <ContentValueUph $mode={mode} $type="small">
            {amountHc}
          </ContentValueUph>
        </Card>
      </div>

      <Box
        sx={{
          width: mode === 'modal' ? '100%' : '176%',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <Typography variant="h4" sx={{ color: theme.palette.table?.fontActive }}>
          {t('collect.modal.summaryModal.cards.subtitleTwo')}
        </Typography>

        {mode === 'modal' ? withBox : withGrid}
      </Box>
    </Stack>
  );
}

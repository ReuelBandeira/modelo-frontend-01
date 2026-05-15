import { Card } from '@/components/UI/Card';
import { IStudyItemSummaryResponse } from '@/interfaces/AvNav/IAnalysis';
import { ContentValue } from '@/pages/Dashboard/styles';
import { Grid2, useTheme } from '@mui/material';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
  data: IStudyItemSummaryResponse;
};

const toCentiseconds = (v: string | number | undefined) => {
  if (v == null) return 0;
  if (typeof v === 'number') return Math.max(0, Math.floor(v * 100));

  const normalized = v.trim().replace(',', '.');
  const parts = normalized.split(':');

  if (parts.length < 2 || parts.length > 3) return 0;

  const [hPart, mPart, sPart] =
    parts.length === 3 ? parts : ['0', parts[0], parts[1]];

  const hours = Number(hPart);
  const minutes = Number(mPart);
  const secondsFloat = Number(sPart);

  if ([hours, minutes, secondsFloat].some((n) => Number.isNaN(n))) return 0;

  const totalSeconds = hours * 3600 + minutes * 60 + secondsFloat;
  return Math.max(0, Math.floor(totalSeconds * 100));
};

const formatCentisecondsToSSCC = (totalCentiseconds: number) => {
  const totalSeconds = Math.floor(totalCentiseconds / 100);
  const centiseconds = totalCentiseconds % 100;
  const pad = (num: number, size = 2) => String(num).padStart(size, '0');
  return `${pad(totalSeconds)},${pad(centiseconds)}`;
};

export const TimeSummaryCards = ({ data }: Props) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const summary = data;
  const agrega = summary?.addsValue ?? '00:00';
  const naoAgrega = summary?.doesNotAddValue ?? '00:00';
  const desperdicio = summary?.waste ?? '00:00';
  const totalFromApi = summary?.totalTime;

  const totalCentiseconds = useMemo(() => {
    if (totalFromApi != null) return toCentiseconds(totalFromApi);

    return [agrega, naoAgrega, desperdicio].reduce(
      (acc: number, v) => acc + toCentiseconds(v),
      0
    );
  }, [agrega, naoAgrega, desperdicio, totalFromApi]);

  const baseWrapper = {
    paddingLeft: '5px',
    height: '100%',
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'space-between',
    boxShadow: '0 0.625rem 0.625rem -0.25rem rgba(0, 0, 0, 0.12)',
  };


  function formatHHMMSSMillisecondsToSSCC(time: string): string {
    return formatCentisecondsToSSCC(toCentiseconds(time));
  }
 


  return (
    <Grid2 container spacing={2} sx={{ marginTop: 0 }}>
      <Grid2 size={3}>
        <Card
          accordion={false}
          type="gray"
          title={t('avnav.analysis.cards.av')}
          description={t('avnav.analysis.cards.description')}
          wrapperStyles={{
            ...baseWrapper,
            borderTop: `3px solid ${theme.palette.card.statusPositive}`,
          }}
          titleStyles={{ paddingLeft: '8px', fontSize: '1rem' }}
          descriptionStyles={{ paddingLeft: '8px' }}
        >
          <div style={{ flexGrow: 1 }} />
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'flex-end',
              flexDirection: 'column',
            }}
          >
            <ContentValue
              $color={theme.palette.card.statusPositive}
              style={{ display: 'flex', alignItems: 'center' }}
            >
              {formatHHMMSSMillisecondsToSSCC(agrega)}
            </ContentValue>
          </div>
        </Card>
      </Grid2>

      <Grid2 size={3}>
        <Card
          accordion={false}
          type="gray"
          title={t('avnav.analysis.cards.nav')}
          description={t('avnav.analysis.cards.description')}
          wrapperStyles={{
            ...baseWrapper,
            borderTop: `3px solid ${theme.palette.card.statusWarning}`,
          }}
          titleStyles={{ paddingLeft: '8px', fontSize: '1rem' }}
          descriptionStyles={{ paddingLeft: '8px' }}
        >
          <div style={{ flexGrow: 1 }} />
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'flex-end',
              flexDirection: 'column',
            }}
          >
            <ContentValue $color={theme.palette.card.statusWarning}>
              {formatHHMMSSMillisecondsToSSCC(naoAgrega)}
            </ContentValue>
          </div>
        </Card>
      </Grid2>

      <Grid2 size={3}>
        <Card
          accordion={false}
          type="gray"
          title={t('avnav.analysis.cards.waste')}
          description={t('avnav.analysis.cards.description')}
          wrapperStyles={{
            ...baseWrapper,
            borderTop: `3px solid ${theme.palette.card.statusError}`,
          }}
          titleStyles={{ paddingLeft: '8px', fontSize: '1rem' }}
          descriptionStyles={{ paddingLeft: '8px' }}
        >
          <div style={{ flexGrow: 1 }} />
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'flex-end',
              flexDirection: 'column',
            }}
          >
            <ContentValue $color={theme.palette.card.statusError}>
              {formatHHMMSSMillisecondsToSSCC(desperdicio)}
            </ContentValue>
          </div>
        </Card>
      </Grid2>

      <Grid2 size={3}>
        <Card
          accordion={false}
          type="gray"
          title={t('avnav.analysis.cards.totalTime')}
          description={t('avnav.analysis.cards.description')}
          wrapperStyles={{
            ...baseWrapper,
            borderTop: `3px solid ${theme.palette.buttons.primaryDefault}`,
          }}
          titleStyles={{ paddingLeft: '8px' }}
          descriptionStyles={{ paddingLeft: '8px' }}
        >
          <div style={{ flexGrow: 1 }} />
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'flex-end',
              flexDirection: 'column',
            }}
          >
            <ContentValue $color={theme.palette.buttons.primaryDefault}>
              {formatCentisecondsToSSCC(totalCentiseconds)}
            </ContentValue>
          </div>
        </Card>
      </Grid2>
    </Grid2>
  );
};

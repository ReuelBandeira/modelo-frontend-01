import { SummaryCard } from '@/components/SummaryCard/CardStudy';
import { Card } from '@/components/UI/Card';
import { StudyResponse } from '@/features/StudyValidation/components/Study/types/study';
import { SummaryChronoanalysisStudyEnum } from '@/features/StudyValidation/enums/headers';
import { Box, FormHelperText, Grid2, TextField } from '@mui/material';
// import { FormHelperText, Grid2, TextField } from '@mui/material';
import { useTranslation } from 'react-i18next';

interface StudyValidationCollectSummaryProps {
  data: StudyResponse | undefined;
  accordionPreview?: boolean;
}

export function StudyValidationCollectSummary({
  data,
  accordionPreview,
}: StudyValidationCollectSummaryProps) {
  const { t } = useTranslation();

  const summaryCardContent = (
    <SummaryCard
      mode="page"
      support={data?.cronoanalysisRequestDto?.workInstructions[0].workHcSupport ?? 0}
      monitor={data?.cronoanalysisRequestDto?.workInstructions[0].workHcMonitor ?? 0}
      lineFiller={data?.cronoanalysisRequestDto?.workInstructions[0].workHcLineSupply ?? 0}
      totalLineHc={data?.cronoanalysisRequestDto?.worTotalLinerHc ?? 0}
      areaKit={data?.cronoanalysisRequestDto?.workInstructions[0].workHcAreakit ?? 0}
      dataAmountWorkstations={data?.amountWorkstation ?? 0}
      dataTotalTime={data?.totalTime ?? 0}
      uph={data?.dataUph ?? 0}
      amountHc={data?.dataAmountlHc ?? 0}
      upph={data?.dataUpph ?? 0}
      stdTime={data?.dataStandardTime ?? 0}
      bottleneck={data?.dataBottleneck ?? 0}
      lob={data?.dataLob ?? 0}
      dataWorkBottleneck={data?.dataWorkBottleneck ?? '0'}
    />
  );

  const observationCardContent = data?.cronoanalysisRequestDto?.cronStudyDescription &&
    data?.cronoanalysisRequestDto?.cronStatus !== 6 &&
    (data?.dataLob < 0.85 || data?.cronoanalysisRequestDto?.cronStatus === 4) && (
      <TextField
        id="description-input"
        fullWidth
        value={data?.cronoanalysisRequestDto?.cronStudyDescription}
        label={t('collect.cards.workstation.description')}
        multiline
        rows={3}
        variant="outlined"
        inputProps={{ maxLength: 255 }}
        disabled
        helperText={
          <FormHelperText>
            <Grid2 container spacing={4} sx={{ flexGrow: 1 }}>
              <Grid2 size={12} sx={{ textAlign: 'right' }}>
                {`${data?.cronoanalysisRequestDto?.cronStudyDescription?.length}/${255}`}
              </Grid2>
            </Grid2>
          </FormHelperText>
        }
      />
    );

  return (
    <Box>
      {!accordionPreview ? (
        <Card title={t(SummaryChronoanalysisStudyEnum.Title)}>{summaryCardContent}</Card>
      ) : (
        <Card accordion={false} title={t(SummaryChronoanalysisStudyEnum.Title)}>{summaryCardContent}</Card>
      )}

      {observationCardContent &&
        (!accordionPreview ? (
          <Card title={t('collect.cards.workstation.observations')}>{observationCardContent}</Card>
        ) : (
          <Card accordion={false} title={t('collect.cards.workstation.observations')}>{observationCardContent}</Card>
        ))}
    </Box>
  );
}

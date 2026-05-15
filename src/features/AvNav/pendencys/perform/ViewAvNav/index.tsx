import { Container } from '@/features/AvNav/styles';
import { CollectionsHeader } from './Header';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { GetAvanav } from '@/services/AvNav/get-avnav';
import { IAvnavListResponse } from '@/interfaces/AvNav/IAvnavList';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/UI/Card';
import { Box, Grid2, useTheme, Typography as Typography2, Typography as TypographyAvNav} from '@mui/material';
import { TimeSummaryCards } from '@/features/AvNav/analysis/components/steps/analysis/components/timeSummaryCards';
import { useTranslation } from 'react-i18next';
import PieDistributionChart from '@/components/Charts/ComposedAvNavPieChart';
import PieWorkZoneChart from '@/components/Charts/ComposedAvNavZonePieChart';
import { OperationList } from '@/features/AvNav/analysis/components/steps/classification/components/listItem';
import { GetChronoanalysisStudyItem } from '@/services/AvNav/get-list-item-classification';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { BoxGroup } from '@/components/FloatingArea';
import { Button } from '@/components/UI';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { PenLine } from 'lucide-react';
import { AvNavTableHeader } from '@/features/AvNav/components/TableHeader';
import ActionPlanTable from './Table';
import { Typography } from '@/features/AvNav/analysis/components/steps/uploadVideo/styles';
import { AutoScrollButton } from '@/components/UI/AutoScrollButton';

type ContextType = {
  scrollRef: React.RefObject<HTMLElement>;
};

export const AvNavAnalysisView = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { scrollRef } = useOutletContext<ContextType>();
  const navigate = useSafeNavigate();

  const [searchParams] = useSearchParams();
  const filterAvNavId = searchParams.get('avnavId');

  const avnavId = filterAvNavId ? Number(filterAvNavId) : null;
  const isValidId = avnavId !== null && !isNaN(avnavId);
  const [operations, setOperations] = useState<any[]>([]);

  const methods = useForm();

  const {
    data: result,
    isLoading,
    // isError,
  } = useQuery<IAvnavListResponse | null>({
    queryKey: ['Avnav-View', avnavId],
    queryFn: () => GetAvanav({ id: avnavId! }),
    enabled: isValidId,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  const dataSummary = result as any;
  console.log('operations', operations);

  const {
    data: studyItem,
    // isLoading: isStudyLoading,
    // isError: isStudyError,
  } = useQuery({
    queryKey: ['avnav-operations', avnavId],
    queryFn: () => GetChronoanalysisStudyItem({ studyId: Number(avnavId), actions: false, pagination: true }),
    enabled: isValidId,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  const dataStudyItem = studyItem as any;

  const {
    data: studyItemActions,
    isLoading: isStudyLoading,
    // isError: isStudyError,
  } = useQuery({
    queryKey: ['avnav-actions', avnavId],
    queryFn: () => GetChronoanalysisStudyItem({ studyId: Number(avnavId), actions: true, pagination: true }),
    enabled: isValidId,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  const dataStudyItemActions = studyItemActions as any;

  return (
    <Container>
      <CollectionsHeader result={result} />
      <Box sx={{ marginTop: '2rem' }}>
        <AvNavTableHeader result={dataSummary} isLoading={isLoading} />
      </Box>
      <Box sx={{ marginTop: '2rem', marginBottom: '1rem' }}>
        <Card title={t('avnav.analysis.timeanalysis.title')} accordion={false}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <TimeSummaryCards data={dataSummary?.dataAnalysis} />
          </Box>
        </Card>
      </Box>
      <Card title={t('avnav.analysis.cardgraphs.graphs')} accordion={true}>
        <Typography2 sx={{ fontSize: '1rem', color: theme.palette.card.font, marginBottom: '1rem' }}>
          {t('avnav.analysis.cardgraphs.checkdata')}
        </Typography2>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <Grid2 container spacing={2} sx={{ marginTop: 0 }}>
            <Grid2 size={5} sx={{ display: 'flex' }}>
              <Card
                accordion={false}
                type="gray"
                title={t('avnav.analysis.cardgraphs.distribution')}
                description={t('avnav.analysis.cardgraphs.activitiesdistribution')}
                wrapperStyles={{
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                   height: 534,
                  width: 542
                }}
              >
                <PieDistributionChart
                  data={dataSummary?.dataAnalysis}
                  outerRadius={110}
                  innerRadiusOffset={52}
                  tooltipTitle="Distribuição"
                />
              </Card>
            </Grid2>
            <Grid2 size={7} sx={{ display: 'flex' }}>
              <Card
                accordion={false}
                type="gray"
                title={t('avnav.analysis.cardgraphs.workareas')}
                description={t('avnav.analysis.cardgraphs.activitiesdistribution')}
                wrapperStyles={{
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  height: 534,
                  width: 1162
                }}
              >
                <PieWorkZoneChart
                  mask={Number(dataSummary?.maskType)}
                  data={dataSummary?.dataAnalysis}
                  outerRadius={110}
                />
              </Card>
            </Grid2>
          </Grid2>
        </Box>
      </Card>
      <Card title={t('avnav.classification.operations.title')} accordion={true}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <TypographyAvNav sx={{ fontSize: '1rem', color: theme.palette.card.font }}>
            {t('avnav.classification.operations.subtitle')}
          </TypographyAvNav>
        </Box>
        <FormProvider {...methods}>
          <form>
            <OperationList
              operations={dataStudyItem}
              setOperations={setOperations}
              maskKey={'1'}
              noActions={true}
            />
          </form>
        </FormProvider>
      </Card>
      <Card title={t('avnav.view.actionPlan.title')} accordion={true}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <TypographyAvNav sx={{ fontSize: '1rem', color: theme.palette.card.font }}>
            {t('avnav.view.actionPlan.subtitle')}
          </TypographyAvNav>
        </Box>
        <ActionPlanTable
          dataStudyItemActions={dataStudyItemActions}
          isLoading={isStudyLoading}
          isView={true}
        />
      </Card>
      <Box
        sx={{
          width: '100%',
          backgroundColor: theme.palette.card.background,
          p: 3,
          borderRadius: 2,
          marginTop: '1rem',
        }}
      >
        <Typography>{t('avnav.view.previewUrl')}</Typography>
        <video
          src={dataSummary?.videoUrl}
          controls
          data-testid="video-preview"
          style={{ width: '100%', borderRadius: '8px' }}
        />
      </Box>
      <BoxGroup sx={{ padding: '16px 64px', marginTop: '2rem' }}>
        <Button variant="outlined" onClick={() => navigate(-1)}>
          {t('avnav.controls.back')}
        </Button>
        <Button variant="contained" type="button">
          <PenLine style={{ marginRight: '0.5rem' }} />
          {t('avnav.controls.editPlane')}
        </Button>
      </BoxGroup>
      <AutoScrollButton scrollRef={scrollRef} />
    </Container>
  );
};

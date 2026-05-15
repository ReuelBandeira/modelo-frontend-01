import { Container } from '@/features/AvNav/styles';
import { CollectionsHeader } from './Header';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { GetAvanav } from '@/services/AvNav/get-avnav';
import { IAvnavListResponse } from '@/interfaces/AvNav/IAvnavList';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/UI/Card';
import {
  Box,
  Grid2,
  Tooltip,
  useTheme,
  Typography as Typography2,
  Typography as TypographyAvNav,
} from '@mui/material';
import { TimeSummaryCards } from '@/features/AvNav/analysis/components/steps/analysis/components/timeSummaryCards';
import { useTranslation } from 'react-i18next';
import PieDistributionChart from '@/components/Charts/ComposedAvNavPieChart';
import PieWorkZoneChart from '@/components/Charts/ComposedAvNavZonePieChart';
import { OperationList } from '@/features/AvNav/analysis/components/steps/classification/components/listItem';
import { GetChronoanalysisStudyItem } from '@/services/AvNav/get-list-item-classification';
import { useEffect, useRef, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { BoxGroup } from '@/components/FloatingArea';
import { Button } from '@/components/UI';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { PenLine } from 'lucide-react';
import { AvNavTableHeader } from '@/features/AvNav/components/TableHeader';
import ActionPlanTable from './Table';
import { Typography } from '@/features/AvNav/analysis/components/steps/uploadVideo/styles';
import { AutoScrollButton } from '@/components/UI/AutoScrollButton';
import { CreateActionModal } from '../Accompany/createActionModal';
import {
  GetResponsibleContent,
  ResponsibleResponse,
} from '@/features/Responsibles/types/responsibles';
import { GetResponsibles } from '@/features/Responsibles/services/get-responsibles';
import { IUsersSummaryList } from '@/interfaces/AvNav/IAnalysis';
import { GetActionStudyAttached } from '@/services/AvNav/get-avnav-action-attached';
import { GetStoragePresignedUrl } from '@/services/AvNav/get-storage';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import PauseCircleOutlineIcon from '@mui/icons-material/PauseCircleOutline';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import FullscreenExitIcon from '@mui/icons-material/FullscreenExit';

interface IPagination {
  onPaginate: (pageIndex: number) => void;
  onPerPage: (event: any) => void;
}

type ContextType = {
  scrollRef: React.RefObject<HTMLElement>;
};

interface IEditingAction {
  actionStudy: {
    studyItemId: number;
  };
  studyId: number;
  id: number;
}

export const AvNavAnalysisView = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { scrollRef } = useOutletContext<ContextType>();
  const navigate = useSafeNavigate();

  const [searchParams] = useSearchParams();
  const filterAvNavId = searchParams.get('avnavId');

  const page = Number(searchParams.get('page') ?? 1);
  const limit = Number(searchParams.get('limit') ?? 10);

  const avnavId = filterAvNavId ? Number(filterAvNavId) : null;
  const isValidId = avnavId !== null && !isNaN(avnavId);
  const [operations, setOperations] = useState<any[]>([]);

  const [openModal, setOpenModal] = useState(false);
  const [editingAction, setEditingAction] = useState<IEditingAction | null>(null);
  const [mode, setMode] = useState<'create' | 'edit' | 'view'>('create');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoContainerRef = useRef<HTMLDivElement | null>(null);

  const pagination: IPagination = {
    onPaginate: (pageIndex: number) => {
      console.log('Paginar para página:', pageIndex);
    },

    onPerPage: (event: any) => {
      console.log('Alterou itens por página:', event.target.value);
    },
  };

  const methods = useForm();

  const formatSsCc = (timeInSeconds: number) => {
    const totalCentiseconds = Math.floor((timeInSeconds || 0) * 100);
    const ss = Math.floor(totalCentiseconds / 100);
    const cc = totalCentiseconds % 100;
    return `${String(ss).padStart(2, '0')},${String(cc).padStart(2, '0')}`;
  };

  function handleRedirect() {
    navigate(`/avnav/accompany?avnavId=${avnavId}`, { state: { avnavId } });
  }

  const { data: responsiblesRes } = useQuery<GetResponsibleContent>({
    queryKey: ['Responsible-One', avnavId],
    enabled: isValidId,
    queryFn: () => GetResponsibles({ limit: 10, page: 1, name: '' }),
  });

  const responsiblesSummary: IUsersSummaryList = (responsiblesRes?.data ?? []).map(
    (r: ResponsibleResponse) => ({
      keyUseId: (r as any).keyUseId ?? (r as any).id,
      keyUseName: (r as any).keyUseName ?? (r as any).name,
    })
  );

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
  // ADD assinatura de URL MIKE
  const { data: storageResponse } = useQuery({
    queryKey: ['storage-presigned-url', result?.videoUrl],
    queryFn: () =>
      GetStoragePresignedUrl({
        url: result?.videoUrl,
      }),
    enabled: !!result?.videoUrl,
  });

  const dataSummary = result as any;
  console.log('operations', operations);

  const {
    data: studyItem,
    //isLoading: isOperationsLoading
    // isError: isStudyError,
  } = useQuery({
    queryKey: ['avnav-operations', avnavId, page, limit],
    queryFn: () =>
      GetChronoanalysisStudyItem({
        page,
        limit,
        studyId: Number(avnavId),
        //actions: true,
        pagination: true,
      }),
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
    queryKey: ['avnav-actions', avnavId, page, limit],
    queryFn: () =>
      GetChronoanalysisStudyItem({
        page,
        limit,
        studyId: Number(avnavId),
        actions: true,
        pagination: true,
      }),
    enabled: isValidId,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  const dataStudyItemActions = studyItemActions as any;

  const { data: dataAttached } = useQuery({
    queryKey: ['GetActionStudyAttached', editingAction?.id],
    queryFn: () => GetActionStudyAttached(Number(editingAction?.id)),
    enabled: !!editingAction?.id,
  });

  const handleView = (action: any) => {
    setEditingAction(action);
    setMode('view');
    setOpenModal(true);
  };

  const idObsolete = result && result?.status && Number(result?.status);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, [storageResponse?.url]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === videoContainerRef.current);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
      return;
    }
    void videoRef.current.play();
    setIsPlaying(true);
  };

  const handleProgressChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const nextValue = Number(event.target.value);
    videoRef.current.currentTime = nextValue;
    setCurrentTime(nextValue);
  };

  const handleToggleFullscreen = async () => {
    const videoContainer = videoContainerRef.current;
    if (!videoContainer) return;

    try {
      if (document.fullscreenElement === videoContainer) {
        await document.exitFullscreen();
        return;
      }
      await videoContainer.requestFullscreen();
    } catch (error) {
      console.error('Fullscreen error', error);
    }
  };

 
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
        <Typography2
          sx={{ fontSize: '1rem', color: theme.palette.card.font, marginBottom: '1rem' }}
        >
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
                  width: 542,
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
                  width: 1162,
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
              pagination={{
                rowsPerPageOptions: [10],
                onRowsPerPageChange: pagination.onPerPage,
                count: dataStudyItem?.length || 0,
                rowsPerPage: limit,
                page: page - 1,
                onPageChange: (_, page) => pagination.onPaginate(page),
              }}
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
          onView={handleView}
          pagination={{
            rowsPerPageOptions: [10],
            onRowsPerPageChange: pagination.onPerPage,
            count: dataStudyItemActions?.length,
            rowsPerPage: limit,
            page: page - 1,
            onPageChange: (_, page) => pagination.onPaginate(page),
          }}
          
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

          <div
            ref={videoContainerRef}
            style={{
              position: 'relative',
              width: '100%',
              height: isFullscreen ? '100vh' : 'auto',
              borderRadius: isFullscreen ? '0' : '.75rem',
              overflow: 'hidden',
              backgroundColor: 'black',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
          <video
            ref={videoRef}
            src={storageResponse?.url}
            data-testid="video-preview"
            style={{ width: '100%',
              height: isFullscreen ? '100%' : '30rem',
              display: 'block',
              objectFit: 'contain',
              borderRadius: isFullscreen ? '0' : '8px' }}
            onLoadedMetadata={() => {
              if (videoRef.current) {
                const total = videoRef.current.duration || 0;
                setDuration(total);
              }
            }}
            onTimeUpdate={() => {
              if (videoRef.current) {
                setCurrentTime(videoRef.current.currentTime);
              }
            }}
            onClick={() => {
              videoRef.current?.pause();
              setIsPlaying(false);
            }}
            onEnded={() => setIsPlaying(false)}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
          />

          </div>
          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Tooltip
              title={
                isPlaying
                  ? t('avnav.videoUpload.controls.pause')
                  : t('avnav.videoUpload.controls.play')
              }
              arrow
            >
              <button
                onClick={handlePlayPause}
                style={{
                  background: theme.palette.buttons.primaryDefault,
                  border: 'none',
                  padding: '.35rem',
                  cursor: 'pointer',
                  borderRadius: '50%',
                  display: 'flex',
                }}
                aria-label={
                  isPlaying
                    ? t('avnav.videoUpload.controls.pause')
                    : t('avnav.videoUpload.controls.play')
                }
                type="button"
              >
                {isPlaying ? (
                  <PauseCircleOutlineIcon
                    sx={{ fontSize: 28, color: theme.palette.default.whiteBlack }}
                  />
                ) : (
                  <PlayCircleOutlineIcon
                    sx={{ fontSize: 28, color: theme.palette.default.whiteBlack }}
                  />
                )}
              </button>
            </Tooltip>
            <Tooltip title={t('avnav.videoUpload.controls.fullScreen')} arrow>
              <button
                onClick={handleToggleFullscreen}
                style={{
                  background: theme.palette.buttons.primaryDefault,
                  border: 'none',
                  padding: '.35rem',
                  cursor: 'pointer',
                  borderRadius: '50%',
                  display: 'flex',
                }}
                aria-label={t('avnav.videoUpload.controls.fullScreen')}
                type="button"
              >
                {isFullscreen ? (
                  <FullscreenExitIcon
                    sx={{ fontSize: 28, color: theme.palette.default.whiteBlack }}
                  />
                ) : (
                  <FullscreenIcon sx={{ fontSize: 28, color: theme.palette.default.whiteBlack }} />
                )}
              </button>
            </Tooltip>
            <input
              type="range"
              min="0"
              max={Number.isFinite(duration) ? duration : 0}
              value={Number.isFinite(currentTime) ? currentTime : 0}
              onChange={handleProgressChange}
              step="0.01"
              style={{ width: '100%', accentColor: theme.palette.inputs?.digitStroke }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.9em',
              color: '#555',
              padding: '0 5px',
            }}
          >
            <span>{formatSsCc(Number.isFinite(currentTime) ? currentTime : 0)}</span>
            <span>{formatSsCc(Number.isFinite(duration) ? duration : 0)}</span>
          </div>
      </Box>
      <BoxGroup sx={{ padding: '16px 64px', marginTop: '2rem' }}>
        <Button variant="outlined" onClick={() => navigate(-1)}>
          {t('avnav.controls.back')}
        </Button>
        {(result && idObsolete === 5) || idObsolete === 4 ? (
          ''
        ) : (
          <Button variant="contained" type="button" onClick={handleRedirect}>
            <PenLine style={{ marginRight: '0.5rem' }} />
            {t('avnav.controls.editPlane')}
          </Button>
        )}
      </BoxGroup>
      <AutoScrollButton scrollRef={scrollRef} />
      <FormProvider {...methods}>
        <CreateActionModal
          open={openModal}
          onClose={() => setOpenModal(false)}
          operation={null}
          onSubmit={() => {}}
          editData={editingAction}
          responsibles={responsiblesSummary}
          mode={mode}
          dataAttached={dataAttached}
          source="accompany"
        />
      </FormProvider>
    </Container>
  );
};

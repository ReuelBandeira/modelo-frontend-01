import { Card } from '@/components/UI/Card';
import { ClassificationStepEnum } from '@/features/AvNav/enums/steps';
import { IAvnavListResponse } from '@/interfaces/AvNav/IAvnavList';
import {
  Box,
  Divider,
  Grid2,
  IconButton,
  Paper,
  Tooltip,
  useTheme,
  Typography as TypographyAvNav,
  List,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { VideoPlayer } from './components/videoPlayer';
import { useEffect, useRef, useState } from 'react';
import { TimeMarker } from './components/timeMarker';
import { MinusThirdIcon } from '@/assets/icons/minusThird';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import PauseCircleOutlineIcon from '@mui/icons-material/PauseCircleOutline';
import { PlusThirdIcon } from '@/assets/icons/plusThird';
import { ButtonTime, ListItem, TypographyFileName } from './styles';
import { FormProvider, useForm } from 'react-hook-form';
import { Button } from '@/components/UI';
import { saveChronoanalysisStudyItem } from '@/services/AvNav/post-item-classification';
import { PlusIcon } from '@/assets/icons/plusIcon';
import { alert } from '@/store/alert';
import { OperationList } from './components/listItem';
import { GetChronoanalysisStudyItem } from '@/services/AvNav/get-list-item-classification';
import { toast } from 'react-toastify';
import { InfoIcon } from 'lucide-react';
import { SwitchAvNav } from '@/components/UserMenu/styles';
import { Dialog } from '@/components/UI/Modal/styles';
import { DialogTitle } from '@/components/Dialog/DialogTitle';
import { DialogContent } from '@/components/Dialog/DialogContent';
import { DialogActions } from '@/components/Dialog/DialogActions';
import { Typography, TypographyH4 } from '../uploadVideo/styles';
import SliderAvnav from '@/components/Slider';
import { useSearchParams } from 'react-router-dom';
import { SchedulingTag } from './components/schedulingTag';
import { formatTimeToHHMMSSCC } from './components/formatTimes';

type ClassificationStepProps = {
  avnavData?: IAvnavListResponse | null;
  maskType: string;
  uploadedVideoSeconds?: any;
  videoURL?: string | null;
  onListChange?: () => void;
};

const formatTime = (timeInSeconds: number) => {
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

export const timeToSeconds = (time: string): number => {
  const [minutes, seconds] = time.split(':').map(Number);
  if (isNaN(minutes) || isNaN(seconds)) return 0;
  return minutes * 60 + seconds;
};

export const timeToSScc = (time: string): number => {
  if (!time) return 0;

  const parts = time.split(':');

  if (parts.length === 3) {
    const [hours, minutes, seconds] = parts;

    const sec = Number(seconds.replace(',', '.'));

    if (isNaN(sec)) return 0;

    return Number(hours) * 3600 + Number(minutes) * 60 + sec;
  }

  if (parts.length === 2) {
    const [minutes, seconds] = parts;

    const sec = Number(seconds.replace(',', '.'));

    if (isNaN(sec)) return 0;

    return Number(minutes) * 60 + sec;
  }

  return 0;
};

export const ClassificationStep = ({
  avnavData,
  maskType,
  uploadedVideoSeconds,
  videoURL,
  onListChange,
}: ClassificationStepProps) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [cronParams] = useSearchParams();

  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [operations, setOperations] = useState<any[]>([]);

  const [periods, setPeriods] = useState<{ start: number; end: number }[]>([]);
  const [isMarkingStart, setIsMarkingStart] = useState(true);
  const avnavIdParam = cronParams.get('avnav') ?? avnavData?.id;

  const [showMask, setShowMask] = useState(false);
  const [maskKey] = useState<string>(maskType);
  const [openMaskInfo, setOpenMaskInfo] = useState(false);
  const [lvlOpacity, setLvlOpacity] = useState<number | number[]>(0.6);
  const [videoVersion, setVideoVersion] = useState(0);
  const [activeTimeField, setActiveTimeField] = useState<'start' | 'end'>('start');
  const formattedUploadedTime = `00:00:${uploadedVideoSeconds}`;

  const effectiveVideoURL = avnavData?.videoUrl || videoURL || '';

  const videoWithCacheBust = effectiveVideoURL ? `${effectiveVideoURL}` : '';

  const methods = useForm<any>({
    defaultValues: {
      id: 0,
      operations: [],
      startTime: '',
      endTime: '',
      typeOperation: '',
      classification: 0 || '',
      workArea: 0 || '',
      description: '',
      totalTime: '',
    },
  });

  const { watch } = methods;

  const watchedFields = watch([
    // 'id',
    'startTime',
    'endTime',
    'typeOperation',
    'classification',
    'workArea',
    'description',
    'totalTime',
  ]);

  const startTime = watch('startTime');
  const endTime = watch('endTime');

  const roundTo2Decimals = (num: number) => {
    return Math.round((num + Number.EPSILON) * 100) / 100;
  };

  const toCentiseconds = (value: string | number | null | undefined) => {
    const numeric = Number(String(value ?? '').replace(',', '.'));
    if (!Number.isFinite(numeric)) return 0;
    return Math.round((numeric + Number.EPSILON) * 100);
  };

  useEffect(() => {
    if (!videoRef.current) return;

    const value = activeTimeField === 'end' ? endTime : startTime;
    if (!value) return;

    const numericValue = Number(String(value).replace(',', '.'));
    if (isNaN(numericValue)) return;

    const rounded = roundTo2Decimals(numericValue);

    if (Math.abs(videoRef.current.currentTime - rounded) > 0.01) {
      videoRef.current.currentTime = rounded;
      setCurrentTime(rounded);
    }
  }, [activeTimeField, endTime, startTime]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const setVideoDuration = () => setDuration(video.duration);
    const handleEnd = () => setIsPlaying(false);

    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('loadedmetadata', setVideoDuration);
    video.addEventListener('ended', handleEnd);

    return () => {
      video.removeEventListener('timeupdate', updateTime);
      video.removeEventListener('loadedmetadata', setVideoDuration);
      video.removeEventListener('ended', handleEnd);
    };
  }, []);

  useEffect(() => {
    if (effectiveVideoURL) {
      setVideoVersion(Date.now());
    }
  }, [effectiveVideoURL]);

  const handlePlayPause = () => {
    if (videoRef.current) {
      isPlaying ? videoRef.current.pause() : videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleRewind = () => videoRef.current && (videoRef.current.currentTime -= 0.02);
  const handleForward = () => videoRef.current && (videoRef.current.currentTime += 0.02);

  const handleProgressChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(event.target.value);
    if (videoRef.current) videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleMarkStart = () => {
    const time = currentTime.toFixed(2).padStart(5, '0');
    setActiveTimeField('start');
    methods.setValue('startTime', time, { shouldValidate: true });
    setIsMarkingStart(false);
  };

  const handleMarkEnd = () => {
    if (!videoRef.current) return;

    const exactTime = videoRef.current.currentTime;

    const rounded = roundTo2Decimals(exactTime);

    const time = rounded.toFixed(2).padStart(5, '0');

    setActiveTimeField('end');
    methods.setValue('endTime', time, { shouldValidate: true });

    videoRef.current.currentTime = rounded;
    videoRef.current.pause();

    setCurrentTime(rounded);
    setIsPlaying(false);
    // setIsMarkingStart(false);
  };

  const handleAddPeriod = () => {
    const formValues = methods.getValues();
    const newStart = timeToSeconds(formValues.startTime);
    const newEnd = timeToSeconds(formValues.endTime);

    if (isNaN(newStart) || isNaN(newEnd) || newStart >= newEnd) {
      console.log('Período inválido. O tempo final deve ser maior que o inicial.');
      return;
    }

    const newPeriod = { start: newStart, end: newEnd };

    for (const existingPeriod of periods) {
      if (newPeriod.start < existingPeriod.end && newPeriod.end > existingPeriod.start) {
        console.log(
          `Atenção: O período ${formatTime(newPeriod.start)}-${formatTime(
            newPeriod.end
          )} cruza com um período existente!`
        );
        return;
      }
    }

    setPeriods([...periods, newPeriod].sort((a, b) => a.start - b.start));
  };

  const handleLogForm = async () => {
    const values = methods.getValues();
    const studyId = avnavIdParam;
    const endCs = toCentiseconds(values.endTime);
    const uploadedMaxCs = toCentiseconds(uploadedVideoSeconds);

    if (!studyId) return;

    try {
      if (uploadedMaxCs > 0 && endCs > uploadedMaxCs) {
        toast.error('Tempo final, maior que tempo total do vídeo.');
      } else {
        await saveChronoanalysisStudyItem({
          studyId: Number(studyId),
          typeOperation: values.typeOperation,
          classification: Number(values.classification),
          workArea: Number(values.workArea),
          description: values.description,
          startTime: formatTimeToHHMMSSCC(`00:00:${String(values.startTime).replace(',', '.')}`),
          endTime: formatTimeToHHMMSSCC(`00:00:${String(values.endTime).replace(',', '.')}`),
          totalTime: formatTimeToHHMMSSCC(`00:00:${String(values.totalTime).replace(',', '.')}`),
        });
        toast.success('Salvo com sucesso!');

        await fetchOperations();

        if (videoRef.current) {
          const end = methods.getValues('endTime');

          const endNumber = Number(String(end).replace(',', '.'));

          const nextTime = endNumber + 0.01;

          videoRef.current.currentTime = nextTime;
          setCurrentTime(nextTime);
        }

        const endNumber = Number(String(values.endTime).replace(',', '.'));
        const nextTime = endNumber + 0.01;
        const formattedNextTime = nextTime.toFixed(2).padStart(5, '0').replace('.', ',');

        // Resetar formulário
        methods.setValue('operations', []);
        methods.reset({
          ...methods.getValues(),
          startTime: '',
          endTime: '',
          typeOperation: '',
          classification: '',
          workArea: '',
          description: '',
          totalTime: '',
        });

        setTimeout(() => {
          methods.setValue('startTime', formattedNextTime, {
            shouldValidate: true,
            shouldDirty: true,
          });
        }, 0);
      }
    } catch (error: any) {
      console.error('Erro ao salvar estudo:', error);
      if (
        error?.response?.data?.message ===
        'There is overlapping intervals directly for this chronoanalysis study'
      ) {
        toast.error(t('avnav.classification.alerts.timeAlready'));
      } else {
        toast.error('Erro ao salvar. Tente novamente.');
      }
    }
  };

  const handleCancel = () => {
    alert.confirm(
      t('avnav.classification.alerts.cancel.title'),
      t('avnav.classification.alerts.cancel.subTitle'),
      () => {
        methods.reset({
          ...methods.getValues(),
          startTime: '',
          endTime: '',
          typeOperation: '',
          classification: '',
          workArea: '',
          description: '',
          totalTime: '',
        });
      },
      () => {},
      { cancelText: t('avnav.classification.alerts.cancel.deny') }
    );
  };

  //opacidade imagem mascara
  const handleOpacity = (event: Event, newValue: number | number[], active: number) => {
    setLvlOpacity(newValue);
    void event;
    void active;
  };

  useEffect(() => {
    async function loadOperations() {
      const studyId = avnavIdParam;
      if (!studyId) return;

      const data = await GetChronoanalysisStudyItem({ studyId: Number(studyId) });
      if (!data) return;

      const ops = data.map((item) => ({
        id: item.id,
        studyId: item.studyId,
        typeOperation: item.typeOperation || '',
        classification: item.classification || '',
        workArea: item.workArea || '',
        startTimeFormatted: item.startTimeFormatted || '',
        endTimeFormatted: item.endTimeFormatted || '',
        totalTimeFormatted: item.totalTimeFormatted || '',
        startTime: item.startTime || '',
        endTime: item.endTime || '',
        totalTime: item.totalTime || '',
        description: item.description || '',
        isEditing: false,
      }));

      setOperations(ops);
      methods.reset({ operations: ops });
    }

    loadOperations();
  }, [avnavIdParam, methods]);

  async function fetchOperations() {
    if (!avnavIdParam) return;
    try {
      const data = await GetChronoanalysisStudyItem({ studyId: Number(avnavIdParam) });
      if (!data) return;
      const ops = data.map((item) => ({
        id: item.id,
        studyId: item.studyId,
        typeOperation: item.typeOperation || '',
        classification: item.classification || '',
        workArea: item.workArea || '',
        startTimeFormatted: item.startTimeFormatted || '',
        endTimeFormatted: item.endTimeFormatted || '',
        startTime: item.startTime || '',
        totalTimeFormatted: item.totalTimeFormatted || '',
        endTime: item.endTime || '',
        totalTime: item.totalTime || '',
        description: item.description || '',
        isEditing: false,
      }));
      setOperations(ops);

      if (onListChange) {
        onListChange();
      }
    } catch (error) {
      console.error('Erro ao buscar operações:', error);
    }
  }

  const handleJumpToTime = (time: string) => {
    const seconds = timeToSScc(time);
    if (videoRef.current) videoRef.current.currentTime = seconds;
    setCurrentTime(seconds);
  };

  const start = Number(String(startTime).replace(',', '.'));
  const end = Number(String(endTime).replace(',', '.'));

  const isInvalidTime = isNaN(start) || isNaN(end) || end <= start;

  const isAddDisabled =
    watchedFields.some((field) => field === '' || field === null || field === undefined) ||
    isInvalidTime;

  const openStrike = openMaskInfo && maskKey === '2';
  const openGolden = openMaskInfo && maskKey === '1';

  const descriptionMarkProgress = () => {
    return (
      <div>
        <b>{t('avnav.classification.schedulingTag.progressing')}</b>
      </div>
    );
  };

  if (effectiveVideoURL) {
    return (
      <>
        <FormProvider {...methods}>
          <Box sx={{ marginTop: '1rem' }}>
            <Card title={t(ClassificationStepEnum.Title)} accordion={false}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <TypographyAvNav sx={{ fontSize: '1rem', color: theme.palette.card.font }}>
                  {t(ClassificationStepEnum.Subtitle)}
                </TypographyAvNav>
                <Grid2 container spacing={2}>
                  <Grid2 size={6}>
                    <VideoPlayer
                      key={`${effectiveVideoURL}-${videoVersion}-${maskType}`}
                      src={videoWithCacheBust}
                      videoRef={videoRef}
                      currentTime={currentTime}
                      duration={duration}
                      zone={showMask}
                      maskKey={maskKey}
                      onProgressChange={handleProgressChange}
                      lvlOpacity={Number(lvlOpacity) ?? 1}
                      onTimeUpdate={(time) => setCurrentTime(time)}
                      onDurationChange={(dur) => setDuration(dur)}
                    />
                    <div
                      style={{
                        marginTop: '1rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0 5px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button
                          onClick={handleRewind}
                          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          <MinusThirdIcon />
                        </button>
                        <button
                          onClick={handlePlayPause}
                          style={{
                            background: theme.palette.buttons.primaryDefault,
                            border: 'none',
                            padding: '.5rem',
                            cursor: 'pointer',
                            borderRadius: '50%',
                            display: 'flex',
                          }}
                        >
                          {isPlaying ? (
                            <PauseCircleOutlineIcon
                              sx={{ fontSize: 32, color: theme.palette.default.whiteBlack }}
                            />
                          ) : (
                            <PlayCircleOutlineIcon
                              sx={{ fontSize: 32, color: theme.palette.default.whiteBlack }}
                            />
                          )}
                        </button>
                        <button
                          onClick={handleForward}
                          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          <PlusThirdIcon />
                        </button>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <ButtonTime
                          $bgColor={theme.palette.success[500]}
                          $colorText={theme.palette.common.black}
                          onClick={handleMarkStart}
                          disabled={!!startTime}
                        >
                          {t('avnav.classification.controls.markStart')}
                        </ButtonTime>
                        <ButtonTime
                          $bgColor={theme.palette.error[500]}
                          $colorText={theme.palette.common.white}
                          onClick={handleMarkEnd}
                          // disabled={isMarkingStart && endTime !== ''}
                        >
                          {t('avnav.classification.controls.markEnd')}
                        </ButtonTime>
                      </div>
                    </div>
                    <Box
                      sx={{
                        mt: 1.5,
                        display: 'block',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        px: '6px',
                      }}
                    >
                      <Box
                        sx={{ display: 'flex', alignItems: 'center', gap: 1.5, marginTop: '1rem' }}
                      >
                        <SwitchAvNav
                          checked={showMask}
                          onChange={(e) => setShowMask(e.target.checked)}
                          inputProps={{ 'aria-label': 'Exibir máscara' }}
                        />
                        <TypographyAvNav>
                          {t('avnav.classification.controls.showMask')}
                        </TypographyAvNav>

                        {
                          <>
                            <SliderAvnav
                              disable={!showMask}
                              value={lvlOpacity}
                              handleChange={handleOpacity}
                            />
                            <TypographyAvNav>
                              {t('avnav.classification.transparency')}
                            </TypographyAvNav>
                          </>
                        }
                      </Box>
                      <Box
                        sx={{ display: 'flex', alignItems: 'center', gap: 1, marginTop: '1rem' }}
                      >
                        <TypographyAvNav>
                          {t('avnav.classification.selectedMask')}{' '}
                          <span style={{ color: theme.palette.initial.title02Mid }}>
                            {maskKey === '2'
                              ? 'Vertical'
                              : maskKey === '1'
                                ? 'Horizontal'
                                : maskKey}
                          </span>
                        </TypographyAvNav>
                        <Tooltip title={t('avnav.classification.instructions')}>
                          <IconButton
                            size="small"
                            aria-label="Informações da máscara"
                            onClick={() => setOpenMaskInfo(true)}
                          >
                            <InfoIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                      {!isMarkingStart ? (
                        <SchedulingTag workstationDesription={descriptionMarkProgress()} />
                      ) : (
                        ''
                      )}
                    </Box>
                  </Grid2>
                  <Grid2 size={6}>
                    <TimeMarker
                      periods={periods}
                      onAddPeriod={handleAddPeriod}
                      maskKey={maskKey}
                      uploadedVideoSeconds={uploadedVideoSeconds}
                      onStartTimeInput={() => setActiveTimeField('start')}
                      onEndTimeInput={() => setActiveTimeField('end')}
                    />
                    <Grid2 size={12} sx={{ display: 'flex', gap: 2, justifyContent: 'end' }}>
                      <Button buttonType="simple" variant="outlined" onClick={handleCancel}>
                        {t('avnav.classification.controls.cancel')}
                      </Button>
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={handleLogForm}
                        disabled={isAddDisabled}
                        startIcon={isAddDisabled ? <PlusIcon color="#b0b6c6" /> : <PlusIcon />}
                      >
                        {t('avnav.classification.controls.add')}
                      </Button>
                    </Grid2>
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
              <form>
                <OperationList
                  operations={operations}
                  setOperations={setOperations}
                  onRefresh={fetchOperations}
                  onJumpToTime={handleJumpToTime}
                  maskKey={maskKey}
                  formattedUploadedTime={formattedUploadedTime}
                />
              </form>
            </Card>
          </Box>
        </FormProvider>
        <Dialog
          open={openStrike}
          onClose={() => setOpenMaskInfo(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
        >
          <DialogTitle sx={{ pb: 0 }}>
            <Typography>{t('avnav.classification.dialog.strikeZone.title')}</Typography>
          </DialogTitle>

          <DialogContent sx={{ pt: 2 }}>
            <TypographyH4>
              {t('avnav.classification.dialog.strikeZone.applicationDescription')}
            </TypographyH4>

            <Box sx={{ display: 'flex', gap: 0.5, mb: 1 }}>
              <TypographyH4>{t('avnav.classification.dialog.strikeZone.mask')}</TypographyH4>
              <span style={{ color: theme.palette.initial.title02Mid }}>
                {maskKey === '2' ? 'Vertical' : 'Horizontal'}
              </span>
            </Box>

            <TypographyH4>
              {t('avnav.classification.dialog.strikeZone.maskDescription')}
            </TypographyH4>

            <Paper
              variant="outlined"
              sx={{
                borderRadius: 2,
                p: 2,
                mb: 1,
                borderColor: theme.palette.divider,
                backgroundColor: theme.palette.modal?.backgroundList,
              }}
            >
              <TypographyFileName>
                {t('avnav.classification.dialog.strikeZone.HowScore')}
              </TypographyFileName>
              <List
                sx={{
                  listStyleType: 'decimal',
                  pl: 3,
                  marginTop: -1,
                }}
                dense
              >
                <ListItem>{t('avnav.classification.dialog.strikeZone.list.first')}</ListItem>
                <ListItem>{t('avnav.classification.dialog.strikeZone.list.second')}</ListItem>
                <ListItem>{t('avnav.classification.dialog.strikeZone.list.third')}</ListItem>
                <ListItem>{t('avnav.classification.dialog.strikeZone.list.fourth')}</ListItem>
                <ListItem>{t('avnav.classification.dialog.strikeZone.list.fiveth')}</ListItem>
                <ListItem>{t('avnav.classification.dialog.strikeZone.list.sixth')}</ListItem>
              </List>
            </Paper>

            <Divider sx={{ mt: 2 }} />
          </DialogContent>

          <DialogActions sx={{ p: 2.5 }}>
            <Button variant="contained" onClick={() => setOpenMaskInfo(false)}>
              {t('avnav.classification.dialog.strikeZone.iUnderstood')}
            </Button>
          </DialogActions>
        </Dialog>
        {/* criar dialogo de golden zone */}
        <Dialog
          open={openGolden}
          onClose={() => setOpenMaskInfo(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
        >
          <DialogTitle sx={{ pb: 0 }}>
            <Typography>{t('avnav.classification.dialog.strikeZone.title')}</Typography>
          </DialogTitle>

          <DialogContent sx={{ pt: 2 }}>
            <TypographyH4>
              {t('avnav.classification.dialog.strikeZone.applicationDescription')}
            </TypographyH4>

            <Box sx={{ display: 'flex', gap: 0.5, mb: 1 }}>
              <TypographyH4>{t('avnav.classification.dialog.strikeZone.mask')}</TypographyH4>
              <span style={{ color: theme.palette.initial.title02Mid }}>
                {maskKey === '2' ? 'Vertical' : 'Horizontal'}
              </span>
            </Box>

            <TypographyH4>
              {t('avnav.classification.dialog.strikeZone.descriptionHorizontal')}
            </TypographyH4>

            <Paper
              variant="outlined"
              sx={{
                borderRadius: 2,
                p: 2,
                mb: 1,
                borderColor: theme.palette.divider,
                backgroundColor: theme.palette.modal?.backgroundList,
              }}
            >
              <TypographyFileName>
                {t('avnav.classification.dialog.strikeZone.HowScore')}
              </TypographyFileName>
              <List
                sx={{
                  listStyleType: 'decimal',
                  pl: 3,
                  marginTop: -1,
                }}
                dense
              >
                <ListItem> {t('avnav.classification.dialog.strikeZone.list.first')}</ListItem>
                <ListItem>{t('avnav.classification.dialog.strikeZone.list.second')}</ListItem>
                <ListItem>{t('avnav.classification.dialog.strikeZone.list.third')}</ListItem>
              </List>
            </Paper>

            <Divider sx={{ mt: 2 }} />
          </DialogContent>

          <DialogActions sx={{ p: 2.5 }}>
            <Button variant="contained" onClick={() => setOpenMaskInfo(false)}>
              {t('avnav.classification.dialog.strikeZone.iUnderstood')}
            </Button>
          </DialogActions>
        </Dialog>
      </>
    );
  }
};

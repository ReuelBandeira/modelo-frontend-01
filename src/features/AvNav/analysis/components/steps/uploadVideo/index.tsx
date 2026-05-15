import { Box, Button, IconButton, useTheme, CircularProgress, List, Tooltip } from '@mui/material';
import {
  Typography,
  TypographyH4,
  TypographyFileName,
  TypographyCenter,
  TypographyH4Center,
  TypographyH4CenterError,
  TypographyH4500,
  ListItem,
  TypographyWhite,
} from './styles';
import { Trash2 } from 'lucide-react';
import UploadIcon from '@mui/icons-material/Upload';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import PauseCircleOutlineIcon from '@mui/icons-material/PauseCircleOutline';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import FullscreenExitIcon from '@mui/icons-material/FullscreenExit';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
// import { uploadVideo } from '@/services/AvNav/post-upload-video';
import { deleteVideo } from '@/services/AvNav/del-video';
import {GetAvanav} from '@services/AvNav/get-avnav';
import { alert } from '@/store/alert';
import CardZone from './components/cardZones';
import { useQuery } from '@tanstack/react-query';

type Props = {
  avnavId: number;
  cronId: number;
  workId: number;
  videoFile: File | null;
  videoURL: string | null;
  onUploaded: (file: File, url: string) => void; // retorna arquivo + URL
  onDeleteSuccess: () => void;
  onMaskTypechange: (value: string) => void;
  onVideoDuration?: (seconds: number) => void;
  maskType: string;
};

const MAX_SIZE_BYTES = 500 * 1024 * 1024; // 500 MB
const ALLOWED_EXTENSIONS = ['.mp4', '.mov'];

export const StepUpload = ({
  avnavId,
  videoFile,
  videoURL,
  onUploaded,
  onDeleteSuccess,
  onMaskTypechange,
  onVideoDuration,
  maskType,
}: Props) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoContainerRef = useRef<HTMLDivElement | null>(null);

  const ERROR_MESSAGE = `${t('avnav.videoUpload.errorDescription')}`;
  const isBlobURL = (url: string) => url.startsWith('blob:');

  //Converte segundos para centesimos de segundos
  const formatSsCc = (timeInSeconds: number) => {
    const totalCentiseconds = Math.round(((timeInSeconds || 0) + Number.EPSILON) * 100);
    const ss = Math.floor(totalCentiseconds / 100);
    const cc = totalCentiseconds % 100;
    return `${String(ss).padStart(2, '0')},${String(cc).padStart(2, '0')}`;
  };

  const getExtension = (name: string) => {
    const idx = name.lastIndexOf('.');
    return idx >= 0 ? name.slice(idx).toLowerCase() : '';
  };

  const isValidVideo = (file?: File | null) => {
    if (!file) return false;
    const ext = getExtension(file.name);
    return (
      file.type.startsWith('video/') &&
      ALLOWED_EXTENSIONS.includes(ext) &&
      file.size <= MAX_SIZE_BYTES
    );
  };

  const {data: avnavObject } = useQuery({
    queryKey: ['Avnav-Id', avnavId],
    queryFn: () => GetAvanav({id: avnavId}),
    enabled: !!avnavId
  })

  const handleUpload = (file: File) => {
  setLoading(true);
  setErrorMessage(null);

  try {
    const url = URL.createObjectURL(file);
    onUploaded(file, url);
  } catch (err) {
    setErrorMessage(ERROR_MESSAGE);
  } finally {
    setLoading(false);
  }
};

  const handleFile = (file?: File | null) => {
    if (!file) return;
    if (!isValidVideo(file)) {
      setErrorMessage(ERROR_MESSAGE);
      return;
    }
    handleUpload(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    handleFile(file);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (event?: React.DragEvent<HTMLDivElement>) => {
    event?.preventDefault();
    event?.stopPropagation();
    setIsDragging(false);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    handleFile(file ?? null);
    if (file && !isValidVideo(file) && inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleAreaClick = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    inputRef.current?.click();
  };

  const handleChangeMask = (value: string) => {
    onMaskTypechange(value);
  };

  const handleDelete = () => {
    alert.confirm(
      t('avnav.alerts.deleteVideo.title'),
      t('avnav.alerts.deleteVideo.subTitle'),
      async () => {
        try {
          await deleteVideo({ avnavId });

          if (videoURL && isBlobURL(videoURL)) {
            URL.revokeObjectURL(videoURL);
          }

          if (inputRef.current) {
            inputRef.current.value = '';
          }

          setErrorMessage(null);
          onDeleteSuccess();
        } catch (error) {
          console.error(error);
          onDeleteSuccess();
        }
      },
      () => {},
      { cancelText: t('avnav.alerts.deleteVideo.deny') }
    );
  };

  // useEffect(() => {
  //   if (videoFile && videoURL === null) {
  //     const url = URL.createObjectURL(videoFile);
  //     onUploaded(videoFile, url);
  //   }
  // }, [videoFile]);

  const openFilePicker = () => {
  if (inputRef.current) {
    inputRef.current.value = ''; // 🔥 O PONTO CRÍTICO
  }

  // força reflow para o browser entender como novo
  setTimeout(() => {
    inputRef.current?.click();
  }, 0);
};

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, [videoURL]);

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
    <>
      <Box
        sx={{
          mt: 1,
          width: '100%',
          backgroundColor: theme.palette.card.background,
          p: 3,
          borderRadius: 2,
        }}
      >
        <Typography>{t('avnav.videoUpload.title')}</Typography>
        <TypographyH4>{t('avnav.videoUpload.description')}</TypographyH4>

        <input
          ref={inputRef}
          type="file"
          accept="video/*"
          style={{ display: 'none' }}
          onChange={handleInputChange}
        />
        <Box
          sx={{
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
            p: 1,
            mb: 0,
            backgroundColor: theme.palette.table?.title,
            boxShadow: 1,
          }}
        >
          <TypographyWhite>{t('avnav.videoUpload.videoAttachment')}</TypographyWhite>
        </Box>

          {videoFile || videoURL ? (
          
            //Renderiza se existe video url ou file 
            <Box
              sx={{
                borderTopLeftRadius: 0,
                borderTopRightRadius: 0,
                borderBottomLeftRadius: 8,
                borderBottomRightRadius: 8,
                p: 2,
                mb: 2,
                backgroundColor: theme.palette.initial?.bgScreem,
                boxShadow: 1,
              }}
            >
              {videoFile ? (
                
                //Rederiza se videoFile existe
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: theme.palette.card?.lineAnexo,
                    px: 2,
                    py: 1,
                    borderRadius: 5,
                    mt: 1,
                  }}
                >
                  <Box>
                    <TypographyFileName>{videoFile.name}</TypographyFileName>
                    <TypographyH4 color="text.secondary">
                      {(videoFile.size / (1024 * 1024)).toFixed(1)} MB
                    </TypographyH4>
                  </Box>
                  <IconButton
                    sx={{ width: 30, height: 30, padding: '6px' }}
                    onClick={handleDelete}
                    aria-label="Remover arquivo"
                  >
                    <Trash2 strokeWidth={2.5} stroke={theme.palette.card?.iconDrop} />
                  </IconButton>
                </Box>
              ) : (
             
                //Renderiza sem videoFile  e com video url
                avnavObject && (
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      backgroundColor: theme.palette.card?.lineAnexo,
                      px: 2,
                      py: 1,
                      borderRadius: 5,
                      mt: 1,
                    }}
                  >
                    <Box>
                      <TypographyFileName>{avnavObject.fileName}</TypographyFileName>
                      <TypographyH4 color="text.secondary">
                        {(avnavObject.videoSizeBytes / (1024 * 1024)).toFixed(1)} MB
                      </TypographyH4>
                    </Box>
                    <IconButton
                      sx={{ width: 30, height: 30, padding: '6px' }}
                      onClick={handleDelete}
                      aria-label="Remover arquivo"
                    >
                      <Trash2 strokeWidth={2.5} stroke={theme.palette.card?.iconDrop} />
                    </IconButton>
                  </Box>
                )
              )}
            </Box>
          ) : (
            // Renderiza sem videoFile e sem video url
            <Box
              sx={{
                borderTopLeftRadius: 0,
                borderTopRightRadius: 0,
                borderBottomLeftRadius: 8,
                borderBottomRightRadius: 8,
                p: 2,
                mb: 2,
                backgroundColor: theme.palette.card?.fillBase,
                boxShadow: 1,
              }}
            >
              <Box
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={handleAreaClick}
                sx={{
                  border: `2px dashed ${theme.palette.modal?.line}`,
                  borderRadius: 2,
                  p: 4,
                  textAlign: 'center',
                  backgroundColor: isDragging
                    ? theme.palette.modal?.line
                    : theme.palette.card?.fillBase,
                  mb: 2,
                  transition: 'background-color 0.2s ease',
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
              >
                {loading ? (
                  <CircularProgress />
                ) : (
                  <>
                    <TypographyCenter>{t('avnav.videoUpload.fileUpload')}</TypographyCenter>
                    <TypographyH4Center>
                      {t('avnav.videoUpload.uploadDescription')}
                    </TypographyH4Center>
                    {errorMessage && (
                      <Box sx={{ mt: 2 }}>
                        <TypographyH4CenterError>
                          <span style={{ color: '#C21D27', fontWeight: 500 }}>
                            {t('avnav.videoUpload.errorTitle')}{' '}
                          </span>
                          {errorMessage}
                        </TypographyH4CenterError>
                      </Box>
                    )}
                    <Button
                      variant="outlined"
                      onClick={(e) => {
                        e.stopPropagation();
                        openFilePicker();
                      }}
                      startIcon={<UploadIcon />}
                      sx={{
                        borderRadius: '50px',
                        borderColor: theme.palette.buttons?.btOutlineDefault,
                        color: theme.palette.buttons?.btOutlineDefault,
                        textTransform: 'none',
                        fontWeight: 500,
                        px: 3,
                        '&:hover': {
                          borderColor: theme.palette.buttons?.btOutlineDefault,
                          backgroundColor: 'rgba(25, 118, 210, 0.04)',
                        },
                      }}
                    >
                      {t('avnav.videoUpload.button.selectFile')}
                    </Button>
                  </>
                )}
              </Box>
            </Box>
          )}

        <TypographyH4500>
          {t('avnav.videoUpload.recommendations.videoRecommendations')}
        </TypographyH4500>
        <List sx={{ listStyleType: 'disc', pl: 3, marginTop: -1 }} dense>
          <ListItem>{t('avnav.videoUpload.recommendations.stableCamera')}</ListItem>
          <ListItem>{t('avnav.videoUpload.recommendations.visibleActivities')}</ListItem>
          <ListItem>{t('avnav.videoUpload.recommendations.interruptions')}</ListItem>
          <ListItem>{t('avnav.videoUpload.recommendations.lighting')}</ListItem>
        </List>
      </Box>

      <Box
        sx={{
          width: '100%',
          backgroundColor: theme.palette.card.background,
          p: 3,
          borderRadius: 2,
          marginTop: 1,
        }}
      >
        <Typography>{t('avnav.videoUpload.cardZone.title')}</Typography>
        <TypographyH4>{t('avnav.videoUpload.cardZone.description')}</TypographyH4>
        <CardZone maskType={maskType} onChangeMaskType={handleChangeMask} />
      </Box>

      {videoURL && (
        <Box
          sx={{
            width: '100%',
            backgroundColor: theme.palette.card.background,
            p: 3,
            borderRadius: 2,
            marginTop: 1,
          }}
        >
          <Typography>{t('avnav.videoUpload.videoPreview')}</Typography>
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
            src={videoURL}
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
                if (onVideoDuration) {
                  onVideoDuration(total);
                }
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
            <Tooltip title={isPlaying ? t('avnav.videoUpload.controls.pause') : t('avnav.videoUpload.controls.play')} arrow>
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
              aria-label={isPlaying ? t('avnav.videoUpload.controls.pause') : t('avnav.videoUpload.controls.play')}
              type="button"
            >
              {isPlaying ? (
                <PauseCircleOutlineIcon sx={{ fontSize: 28, color: theme.palette.default.whiteBlack }} />
              ) : (
                <PlayCircleOutlineIcon sx={{ fontSize: 28, color: theme.palette.default.whiteBlack }} />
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
                <FullscreenExitIcon sx={{ fontSize: 28, color: theme.palette.default.whiteBlack }} />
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
      )}
    </>
  );
};

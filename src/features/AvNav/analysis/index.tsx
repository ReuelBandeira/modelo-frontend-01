import { Container } from '../styles';
import { useLocation, useSearchParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AvnavHeader } from './components/header';
import { GetStudy } from '@/features/StudyValidation/components/Study/services/get-study';
import { AvnavControl } from './components/control';
import { StepNavigation } from './components/stepNavigation/index';
import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { StepUpload } from './components/steps/uploadVideo';
import { SelectPostStep } from './components/steps/selectPost';
import { FormProvider, useForm } from 'react-hook-form';
import { avNavSchema, AvNavSchema } from '@/features/validations/AvNav';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  GetVideoUrl,
  uploadToS3PresignedUrl,
  uploadVideo,
} from '@/services/AvNav/patch-upload-video';
import { toast } from 'react-toastify';
import { alert } from '@/store/alert';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { selectedPost } from '@/services/AvNav/post-selected-workstation';
import { AxiosError } from 'axios';
import { ClassificationStep } from './components/steps/classification';
import { GetAvanav } from '@/services/AvNav/get-avnav';
//import { GetAvnavIds } from '@/services/AvNav/get-avnav-ids';
import { IStudyItemSummaryResponse } from '@/interfaces/AvNav/IAnalysis';
import { GetStudyItemSummary } from '@/services/AvNav/get-avnav-analysis';
import { updateMask } from '@services/AvNav/put-switch-mask';
import { AnalysisStep } from './components/steps/analysis';
import { saveChronoStudy } from '@/services/AvNav/put-chronoanalysis-study';
import { GetChronoanalysisStudyItem } from '@/services/AvNav/get-list-item-classification';
import { IClassificationListItem } from '@/interfaces/AvNav/IClassificationListItem';
import { Loading } from './components/steps/uploadVideo/components/loading';
import { bustS3Cache } from '@/utils/bustS3Cache';
import { deleteOperationByAvnav } from '@/services/AvNav/del-operations-byavnav';
import { GetStoragePresignedUrl } from '@/services/AvNav/get-storage';

type controlSteps = {
  step: number;
  isValid: boolean;
};

export const AvNavAnalysis = () => {
  const [cronParams] = useSearchParams();
  const { t } = useTranslation();
  const { state } = useLocation();
  const [avnavIdParamSave, setAvnavIdParam] = useState<string | null>(
    cronParams.get('avnav') ?? state?.avnav
  );

  const queryClient = useQueryClient();

  const navigate = useSafeNavigate();

  const cronIdParam = cronParams.get('cronId') ?? state?.cronId;
  const editParam = cronParams.get('edit') ?? state?.edit;

  const avnavIdParam = cronParams.get('avnav') ?? avnavIdParamSave;

  const [uploadedVideoURL, setUploadedVideoURL] = useState<string | null>(null);
  const [uploadedVideoFile, setUploadedVideoFile] = useState<File | null>(null);
  const [uploadedVideoSeconds, setUploadedVideoSeconds] = useState<number | null>(null);
  const maskParam = cronParams.get('mask') ?? state.mask;
  // const [maskfromDraft, setMaskFromDraft] = useState<string>('');
  const [maskTypeSelected, setMaskTypeSelected] = useState<string>(maskParam ?? '');
  const lastMaskRef = useRef<string | null>(null);
  const maskLoadedFromApiRef = useRef<boolean>(false);

  const [localAvnavData, setLocalAvnavData] = useState<any>(null);
  const [operationRecordedData, setOperationRecordedData] = useState<
    IClassificationListItem[] | null
  >(null);

  const [isUploading, setIsUploading] = useState(false);

  const [studySummary, setStudySummary] = useState<IStudyItemSummaryResponse | null>(null);
  console.log('studySummary', studySummary);

  const stepFromUrl = Number(cronParams.get('step'));

  const [newAvNav, setNewAvNav] = useState<boolean>(false);
  const [progress, setProgress] = useState(0);

  const [activeStep, setActiveStep] = useState<controlSteps>(() => ({
    step: !isNaN(stepFromUrl) ? stepFromUrl : 0,
    isValid: false,
  }));

  const { data: resultAvnav } = useQuery({
    queryKey: ['Avnav-One', avnavIdParam],
    queryFn: () => GetAvanav({ id: Number(avnavIdParam) || undefined }),
    enabled: !!avnavIdParam && newAvNav === false,
  });

  const { data, isLoading } = useQuery({
    queryKey: ['Study-Validation', cronIdParam],
    queryFn: () => GetStudy({ id: cronIdParam }),
  });

  const steps = [
    `${t('avnav.stepNavigation.post')}`,
    `${t('avnav.stepNavigation.video')}`,
    `${t('avnav.stepNavigation.classification')}`,
    `${t('avnav.stepNavigation.analysis')}`,
  ];

  const status = {
    draft: 1,
    inProgress: 2,
    completed: 3,
    canceled: 4,
  };

  const updateStep = (step: number) => {
    setActiveStep({
      step,
      isValid: validateStep(step),
    });

    navigate(
      `/avnav/analysis?cronId=${cronIdParam}&workId=${selectedWorkstationId}&edit=${editParam ?? false}&avnav=${avnavIdParam}&mask=${maskTypeSelected}&step=${step}`,
      { replace: true }
    );
  };

  const methods = useForm<AvNavSchema>({
    resolver: yupResolver(avNavSchema),
    defaultValues: { workstationId: undefined },
  });

  const handleGlobalMaskTypeChange = (newMaskType: string) => {
    // guarda a máscara anterior corretamente; só atualiza se havia uma seleção anterior
    if (maskTypeSelected) {
      lastMaskRef.current = maskTypeSelected;
    }

    setMaskTypeSelected(newMaskType);

    navigate(
      `/avnav/analysis?cronId=${cronIdParam}&workId=${selectedWorkstationId}&edit=${editParam ?? false}&avnav=${avnavIdParam}&mask=${newMaskType}&step=${activeStep.step}`,
      {
        replace: true,
        state: { ...state, mask: newMaskType, step: activeStep.step },
      }
    );
  };

  //get avnav id da seleção do posto
  const handleSelectAvnavId = (id: number | null) => {
    if (id) {
      setAvnavIdParam(String(id));
    } else {
      setAvnavIdParam(null);
    }
  };

  const { watch, reset } = methods;

  const selectedWorkstationId = watch('workstationId');

  // 🔥 RESET TOTAL PARA NOVO AVNAV
  useEffect(() => {
    if (!newAvNav) return;

    setUploadedVideoFile(null);
    setUploadedVideoURL(null);
    setUploadedVideoSeconds(null);
    setMaskTypeSelected('');
    lastMaskRef.current = null;
    maskLoadedFromApiRef.current = false;
    setLocalAvnavData(null);

    reset({
      workstationId: Number(selectedWorkstationId),
      videoUrl: undefined,
    });
  }, [newAvNav, reset, selectedWorkstationId]);

  const isOperationData = async () => {
    if (!localAvnavData?.id) {
      return null;
    }
    const id = localAvnavData.id;
    try {
      const data = await GetChronoanalysisStudyItem({ studyId: id });
      return data;
    } catch (err) {
      console.error('error in get chrono study item', err);
      return null;
    }
  };

  const deleteOpeartionsByAnav = async () => {
    if (!operationRecordedData?.length) return;

    try {
      const data = await deleteOperationByAvnav({ Avnavid: Number(avnavIdParam) });
      return data;
    } catch (error) {
      console.error('error in delete associated items to avnav', error);
      return null;
    }
  };

  const isValidateOperations =
    Array.isArray(operationRecordedData) && operationRecordedData.length > 0;

  const validateStep = (step: number) => {
    switch (step) {
      case 0:
        return !!selectedWorkstationId;
      case 1:
        return !!uploadedVideoURL && !!maskTypeSelected && Number(maskTypeSelected) > 0;
      case 2:
        return isValidateOperations;
      case 3:
        return true;
      case 4:

      default:
        return false;
    }
  };

  useEffect(() => {
    async function checkData() {
      const result = await isOperationData();
      setOperationRecordedData(result);
    }

    if (activeStep.step === 2) {
      checkData();
    }
  }, [activeStep.step, localAvnavData]);

  // 🔄 Carrega dados SOMENTE em edição
  useEffect(() => {
    if (!resultAvnav || newAvNav) return;

    const load = async () => {
      const normalized = await normalizeAvnav(resultAvnav);

      setLocalAvnavData(normalized);

      reset({
        workstationId: Number(normalized.workId),
        videoUrl: normalized.videoUrl,
      });

      if (normalized.videoUrl) {
        setUploadedVideoURL(normalized.videoUrl);
        // ⚠️ NÃO use bustS3Cache aqui se for URL assinada
      }

      if (resultAvnav.maskType && !maskLoadedFromApiRef.current) {
        const mask = String(resultAvnav.maskType);
        setMaskTypeSelected(mask);
        lastMaskRef.current = mask;
        maskLoadedFromApiRef.current = true;
      }
    };

    load();
  }, [resultAvnav, newAvNav, reset]);

  useEffect(() => {
    setActiveStep((prev) => ({
      ...prev,
      isValid: validateStep(prev.step),
    }));
  }, [
    selectedWorkstationId,
    uploadedVideoFile,
    uploadedVideoURL,
    maskTypeSelected,
    operationRecordedData,
  ]);

  useEffect(() => {
    if (state?.step !== undefined) {
      setActiveStep({
        step: state.step,
        isValid: validateStep(state.step),
      });
    }
  }, [state]);

  // 🚫 NÃO ler mask da URL se for novo
  useEffect(() => {
    if (newAvNav) return;

    const mask = cronParams.get('mask');
    if (mask) setMaskTypeSelected(mask);
  }, [cronParams, newAvNav]);

  const handleNewAvNav = (isNew: boolean) => {
    setNewAvNav(isNew);
  };

  useEffect(() => {
    if (resultAvnav?.id) {
      setAvnavIdParam(String(resultAvnav.id));
    }
  }, [resultAvnav]);

  const normalizeAvnav = async (avnav: any) => {
    if (!avnav) return avnav;

    let signedUrl: string | null = null;

    if (avnav.videoUrl) {
      const storageResponse = await GetStoragePresignedUrl({
        url: avnav.videoUrl,
      });

      signedUrl = storageResponse?.url ?? null;
    }

    return {
      ...avnav,
      videoUrl: signedUrl,
    };
  };

  const handleNext = async () => {
    switch (activeStep.step) {
      case 0: {
        // if (avnavIdParam && avnavIdParam !== '0') {
        //   // Apenas atualiza a URL e avança, SEM chamar selectedPost novamente
        //   const nextStep = activeStep.step + 1;
        //   updateStep(nextStep);
        //   return;
        // }

        try {
          const response = await selectedPost({
            videoUrl: '',
            fileName: '',
            cronId: Number(cronIdParam),
            workId: Number(selectedWorkstationId),
            step: Number(activeStep.step),
          });
          const newAvnavId = String(response.id);
          setAvnavIdParam(newAvnavId);

          const nextStep = activeStep.step + 1;
          //updateStep(nextStep);

          setActiveStep({
            step: nextStep,
            isValid: validateStep(nextStep),
          });

          if (newAvNav === true) {
            navigate(
              `/avnav/analysis?cronId=${cronIdParam}&workId=${selectedWorkstationId}&edit=false&avnav=${newAvnavId}&mask=${''}`,
              { replace: true, state: { step: nextStep } }
            );
          } else {
            // Atualiza a URL com replace (não cria histórico extra)
            navigate(
              `/avnav/analysis?cronId=${cronIdParam}&workId=${selectedWorkstationId}&edit=false&avnav=${newAvnavId}&mask=${maskTypeSelected}`,
              { replace: true, state: { step: nextStep } }
            );
          }
        } catch (err: any) {
          const error = err as AxiosError<{ message?: string; error?: string }>;
          const errorMessage =
            error.response?.data?.message || error.response?.data?.error || error.message;

          const isSafeError =
            errorMessage === 'ChronoanalysisStudy is in Draft' ||
            errorMessage === 'Avnav Study item not exists.';

          if (isSafeError) {
            const nextStep = activeStep.step + 1;
            updateStep(nextStep); // Força o avanço para o Step 1
          } else {
            console.error('Erro ao selecionar posto:', errorMessage);
            toast.error(t('avnav.toast.error'));
          }
        }

        break;
      }

      case 1: {
        const nextStep = activeStep.step + 1;
        const previousMask = lastMaskRef.current ?? '';
        const selectedMask = String(maskTypeSelected) ?? '';

        if (previousMask !== '' && previousMask !== selectedMask) {
          alert.confirm(
            t('avnav.videoUpload.cardZone.alert.title'),
            t('avnav.videoUpload.cardZone.alert.description'),
            async () => {
              lastMaskRef.current = selectedMask;
              setMaskTypeSelected(selectedMask);
              try {
                if (uploadedVideoURL) {
                  const response = await updateMask({
                    maskType: Number(selectedMask),
                    avnavId: Number(avnavIdParam),
                  });

                  let activeVideoUrl = response?.videoUrl;

                  if (!activeVideoUrl && uploadedVideoFile) {
                    activeVideoUrl = URL.createObjectURL(uploadedVideoFile);
                  } else if (!activeVideoUrl && uploadedVideoURL) {
                    activeVideoUrl = uploadedVideoURL;
                  }

                  await queryClient.invalidateQueries({ queryKey: ['Avnav-One', avnavIdParam] });

                  if (activeVideoUrl) {
                    const fresh = bustS3Cache(activeVideoUrl);
                    setUploadedVideoURL(fresh);
                    setLocalAvnavData((prev: any) => (prev ? { ...prev, videoUrl: fresh } : prev));
                  }
                  updateStep(nextStep);
                } else if (uploadedVideoURL && uploadedVideoURL !== '') {
                  const response = await updateMask({
                    maskType: Number(maskTypeSelected),
                    avnavId: Number(avnavIdParam),
                  });
                  if (response?.videoUrl !== '') {
                    setUploadedVideoURL(response.videoUrl);
                    setLocalAvnavData((prev: any) =>
                      prev ? { ...prev, videoUrl: response.videoUrl } : prev
                    );
                  }

                  // Apenas avança sem chamar serviço
                  updateStep(nextStep);
                }
              } catch (err) {
                const error = err as AxiosError<{ message?: string; error?: string }>;
                const errorMessage =
                  error.response?.data?.message ||
                  error.response?.data?.error ||
                  error.message ||
                  t('avnav.toast.error');

                const isSafeError =
                  errorMessage === 'ChronoanalysisStudy is in Draft' ||
                  errorMessage === 'Avnav Study item not exists.';

                if (isSafeError) {
                  setActiveStep((prev) => ({
                    step: prev.step + 1,
                    isValid: validateStep(prev.step + 1),
                  }));
                } else {
                  toast.error(errorMessage);
                }

                // if (errorMessage === 'ChronoanalysisStudy is in Draft') {
                //   setActiveStep((prev) => ({
                //     step: prev.step + 1,
                //     isValid: validateStep(prev.step + 1),
                //   }));
                // } else {
                //   toast.error(errorMessage);
                // }

                //  if (errorMessage === 'Avnav Study item not exists.') {
                //   setActiveStep((prev) => ({
                //     step: prev.step + 1,
                //     isValid: validateStep(prev.step + 1),
                //   }));
                // } else {
                //   toast.error(errorMessage);
                // }
              }
            },
            () => {},
            { cancelText: t('avnav.videoUpload.cardZone.alert.no') }
          );
          return;
        }

        try {
          if (uploadedVideoFile) {
            console.log('aqui1');

            // 1. Busca URL presigned
            const urlUploadVideo = await GetVideoUrl({ id: Number(avnavIdParam) });

            if (!urlUploadVideo?.url) {
              throw new Error('Video URL is null');
            }

            setIsUploading(true);
            setProgress(0);
            try {
              // 2. Upload para S3
              await uploadToS3PresignedUrl(urlUploadVideo.url, uploadedVideoFile, false, (percent) => {
                setProgress(percent);
                console.log('Upload concluído!');
              });
            } finally {
              setIsUploading(false);
              setProgress(0);
            }
            // 3. Finaliza no backend (MESMO fluxo que já ativa loading)
            const response = await uploadVideo({
              avnavId: Number(avnavIdParam),
              maskType: Number(maskTypeSelected),
              totalTime: Number(uploadedVideoSeconds),
              filename: uploadedVideoFile.name,
            });

            // 🔹 4. Atualiza vídeo
            if (response?.videoUrl) {
              const storageResponse = await GetStoragePresignedUrl({
                url: response.videoUrl,
              });

              if (!storageResponse?.url) {
                throw new Error('Storage presigned URL is null');
              }

              setUploadedVideoURL(storageResponse.url);

              setLocalAvnavData((prev: any) =>
                prev ? { ...prev, videoUrl: storageResponse.url } : prev
              );
            }

            await queryClient.invalidateQueries({
              queryKey: ['Avnav-One', avnavIdParam],
            });

            updateStep(activeStep.step + 1);
          } else if (uploadedVideoURL && uploadedVideoURL !== '') {
            // Usa o fileName retornado pela API; fallback extrai somente o segmento de path sem query string
            const filename =
              resultAvnav?.fileName ??
              new URL(uploadedVideoURL).pathname.split('/').pop() ??
              'video.mp4';
            const response = await uploadVideo({
              avnavId: Number(avnavIdParam),
              maskType: Number(maskTypeSelected),
              totalTime: Number(uploadedVideoSeconds),
              filename: filename,
            });

            updateStep(activeStep.step + 1);
            return response;
          }
        } catch (err) {
          setIsUploading(false);
          const error = err as AxiosError<{ message?: string; error?: string }>;

          const errorMessage =
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||
            t('avnav.toast.error');

          if (errorMessage === 'ChronoanalysisStudy is in Draft') {
            updateStep(activeStep.step + 1);
          } else {
            toast.error(errorMessage);
          }
        }

        break;
      }
      case 2: {
        try {
          const summary = await GetStudyItemSummary({
            studyId: Number(avnavIdParam),
          });

          if (summary) setStudySummary(summary);

          const nextStep = activeStep.step + 1; // 3
          updateStep(nextStep);

          navigate(
            `/avnav/analysis?cronId=${cronIdParam}&workId=${selectedWorkstationId}&edit=${editParam ?? false}&avnav=${avnavIdParam}&mask=${maskTypeSelected}`,
            { replace: true, state: { step: nextStep } }
          );
        } catch (err) {
          const error = err as AxiosError<{ message?: string; error?: string }>;
          const errorMessage =
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||
            t('avnav.toast.error');

          toast.error(errorMessage);
        }
        break;
      }

      case 3:
      case 4:
        const nextStep = activeStep.step + 1;
        updateStep(nextStep);
        break;

      default:
        break;
    }
  };

  const handleSaveDraft = () => {
    alert.confirm(
      t('avnav.alerts.saveDraft.title'),
      t('avnav.alerts.saveDraft.subTitle'),
      async () => {
        switch (activeStep.step) {
          case 0: {
            try {
              await selectedPost({
                videoUrl: '',
                fileName: '',
                cronId: Number(cronIdParam),
                workId: Number(selectedWorkstationId),
                step: Number(activeStep.step),
              });
              toast.success(t('avnav.toast.sucess'));
            } catch (err) {
              const error = err as AxiosError<{ message?: string; error?: string }>;
              const errorMessage =
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                t('avnav.toast.error');

              if (errorMessage === 'ChronoanalysisStudy is in Draft') {
                toast.success(t('avnav.toast.sucess'));
              } else {
                toast.error(errorMessage);
              }
            }
            break;
          }

          case 1:
            const previousMask = lastMaskRef.current ?? '';
            const selectedMask = String(maskTypeSelected) ?? '';

            if (previousMask !== '' && previousMask !== selectedMask) {
              alert.confirm(
                t('avnav.videoUpload.cardZone.alert.title'),
                t('avnav.videoUpload.cardZone.alert.description'),
                async () => {
                  lastMaskRef.current = selectedMask;
                  setMaskTypeSelected(selectedMask);
                  try {
                    if (uploadedVideoURL) {
                      const response = await updateMask({
                        maskType: Number(selectedMask),
                        avnavId: Number(avnavIdParam),
                      });

                     
                      let activeVideoUrl = response?.videoUrl;

                      if (!activeVideoUrl && uploadedVideoFile) {
                        activeVideoUrl = URL.createObjectURL(uploadedVideoFile);
                      } else if (!activeVideoUrl && uploadedVideoURL) {
                        activeVideoUrl = uploadedVideoURL;
                      }

                      await queryClient.invalidateQueries({
                        queryKey: ['Avnav-One', avnavIdParam],
                      });

                      if (activeVideoUrl) {
                        setUploadedVideoURL(activeVideoUrl);
                        setLocalAvnavData((prev: any) =>
                          prev ? { ...prev, videoUrl: activeVideoUrl } : prev
                        );
                      }
                      setActiveStep((prev) => ({
                        step: prev.step + 1,
                        isValid: validateStep(prev.step + 1),
                      }));
                    } else if (uploadedVideoURL && uploadedVideoURL !== '') {
                      const response = await updateMask({
                        maskType: Number(maskTypeSelected),
                        avnavId: Number(avnavIdParam),
                      });
                      if (response?.videoUrl !== '') {
                        setUploadedVideoURL(response.videoUrl);
                        setLocalAvnavData((prev: any) =>
                          prev ? { ...prev, videoUrl: response.videoUrl } : prev
                        );
                      }

                      // Apenas avança sem chamar serviço
                      setActiveStep((prev) => ({
                        step: prev.step + 1,
                        isValid: validateStep(prev.step + 1),
                      }));
                    }
                  } catch (err) {
                    const error = err as AxiosError<{ message?: string; error?: string }>;
                    const errorMessage =
                      error.response?.data?.message ||
                      error.response?.data?.error ||
                      error.message ||
                      t('avnav.toast.error');

                    const isSafeError =
                      errorMessage === 'ChronoanalysisStudy is in Draft' ||
                      errorMessage === 'Avnav Study item not exists.';

                    if (isSafeError) {
                      setActiveStep((prev) => ({
                        step: prev.step + 1,
                        isValid: validateStep(prev.step + 1),
                      }));
                    } else {
                      toast.error(errorMessage);
                    }

                    // if (errorMessage === 'ChronoanalysisStudy is in Draft') {
                    //   setActiveStep((prev) => ({
                    //     step: prev.step + 1,
                    //     isValid: validateStep(prev.step + 1),
                    //   }));
                    // } else {
                    //   toast.error(errorMessage);
                    // }

                    //  if (errorMessage === 'Avnav Study item not exists.') {
                    //   setActiveStep((prev) => ({
                    //     step: prev.step + 1,
                    //     isValid: validateStep(prev.step + 1),
                    //   }));
                    // } else {
                    //   toast.error(errorMessage);
                    // }
                  }
                },
                () => {},
                { cancelText: t('avnav.videoUpload.cardZone.alert.no') }
              );
              return;
            }

            try {
              if (uploadedVideoFile) {
                const urlUploadVideo = await GetVideoUrl({ id: Number(avnavIdParam) });

                if (urlUploadVideo === null) {
                  throw new Error('Video URL is null');
                }

                setIsUploading(true);
                setProgress(0);
                try {
                  // 2. Upload para S3
                  await uploadToS3PresignedUrl(urlUploadVideo.url, uploadedVideoFile, false, (percent) => {
                    setProgress(percent);
                    console.log('Upload concluído!');
                  });
                } finally {
                  setIsUploading(false);
                  setProgress(0);
                }
                await uploadVideo({
                  avnavId: Number(avnavIdParam),
                  maskType: Number(maskTypeSelected),
                  filename: uploadedVideoFile.name,
                  totalTime: Number(uploadedVideoSeconds),
                });

                await queryClient.invalidateQueries({ queryKey: ['Avnav-One', avnavIdParam] });
                toast.success(t('avnav.toast.sucess'));
              } else {
                toast.success(t('avnav.toast.sucess'));
              }
            } catch (err) {
              const error = err as AxiosError<{ message?: string; error?: string }>;
              const errorMessage =
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                t('avnav.toast.error');

              if (errorMessage === 'ChronoanalysisStudy is in Draft') {
                toast.success(t('avnav.toast.sucess'));
              } else {
                toast.error(errorMessage);
              }
            }
            break;

          case 2:
          case 3:
          case 4:
            console.log(`Salvar rascunho step ${activeStep.step}`);
            toast.success(t('avnav.toast.sucess'));
            break;
        }
      },
      async () => {
        switch (activeStep.step) {
          case 0:
            try {
              await selectedPost({
                videoUrl: '',
                fileName: '',
                cronId: Number(cronIdParam),
                workId: Number(selectedWorkstationId),
                step: Number(activeStep.step),
              });
              toast.success(t('avnav.toast.sucess'));
              navigate('/avnav');
            } catch (err) {
              const error = err as AxiosError<{ message?: string; error?: string }>;
              const errorMessage =
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                t('avnav.toast.error');

              if (errorMessage === 'ChronoanalysisStudy is in Draft') {
                toast.success(t('avnav.toast.sucess'));
                navigate('/avnav');
              } else {
                toast.error(errorMessage);
              }
            }
            break;

          case 1:
            try {
              if (uploadedVideoFile) {
                const urlUploadVideo = await GetVideoUrl({ id: Number(avnavIdParam) });

                if (urlUploadVideo === null) {
                  throw new Error('Video URL is null');
                }

                setIsUploading(true);
                setProgress(0);
                try {
                  // 2. Upload para S3
                  await uploadToS3PresignedUrl(urlUploadVideo.url, uploadedVideoFile, false, (percent) => {
                    setProgress(percent);
                    console.log('Upload concluído!');
                  });
                } finally {
                  setIsUploading(false);
                  setProgress(0);
                }
                await uploadVideo({
                  avnavId: Number(avnavIdParam),
                  maskType: Number(maskTypeSelected),
                  filename: uploadedVideoFile.name,
                  totalTime: Number(uploadedVideoSeconds),
                });
                toast.success(t('avnav.toast.sucess'));
                 navigate('/avnav');
              } else {
                 // se sem mudança no video file sai para listagem avnav
                    console.log("No file found, navigating anyway");
                     toast.success(t('avnav.toast.sucess'));
                    navigate('/avnav');
              }
            } catch (err) {
              const error = err as AxiosError<{ message?: string; error?: string }>;
              const errorMessage =
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                t('avnav.toast.error');

              if (errorMessage === 'ChronoanalysisStudy is in Draft') {
                toast.success(t('avnav.toast.sucess'));
                navigate('/avnav');
              } else {
                toast.error(errorMessage);
              }
            }
            break;

          case 2:
          case 3:
          case 4:
            console.log(`Salvar e sair no step ${activeStep.step}`);
            toast.success(t('avnav.toast.sucess'));
            navigate('/avnav');
            break;
        }
      },
      {
        confirmText: t('avnav.alerts.saveDraft.confirm'),
        cancelText: t('avnav.alerts.saveDraft.confirmExit'),
        cancelMode: 'primary',
        onThirdOption: () => {
          // Continuar edição
        },
        thirdOptionText: t('avnav.alerts.saveDraft.deny'),
      }
    );
  };

  const handleDeleteSuccess = async () => {
    // Preserva a máscara atual como "anterior" antes de limpar,
    // garantindo que o modal de confirmação apareça ao trocar de máscara após re-upload
    if (maskTypeSelected) {
      lastMaskRef.current = maskTypeSelected;
    }

    setUploadedVideoFile(null);
    setUploadedVideoURL(null);
    setMaskTypeSelected('');

    await queryClient.invalidateQueries({ queryKey: ['Avnav-One', avnavIdParam] });
  };

  const handleBack = () => {
    const prevStep = activeStep.step - 1;
    updateStep(prevStep);
  };

  const handleCancel = () => {
    alert.confirm(
      t('avnav.alerts.cancel.title'),
      t('avnav.alerts.cancel.subTitle'),
      () => navigate(-1),
      () => {},
      { cancelText: t('avnav.alerts.cancel.deny') }
    );
  };

  const refreshOperations = async () => {
    setNewAvNav(false);
    const result = await isOperationData();
    setOperationRecordedData(result);
  };

  const saveChronoanalysisStudy = async () => {
    try {
      if (!avnavIdParam) return 'Avnavid is null';

      const response = await saveChronoStudy({
        avnavId: Number(avnavIdParam),
        status: status.completed,
      });
      navigate('/avnav');

      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message?: string; error?: string }>;
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        t('avnav.toast.error');

      console.error('error in save avnav', errorMessage);
    }
  };
  const renderStepContent = () => {
    switch (activeStep.step) {
      case 0:
        return (
          <SelectPostStep
            cronId={cronIdParam}
            data={data}
            onSelectAvnav={handleSelectAvnavId}
            onNewAvNav={handleNewAvNav}
          />
        );
      case 1:
        return (
          <>
            <Loading open={isUploading} progress={progress} />

            <StepUpload
              key={newAvNav ? 'new-avnav-upload' : avnavIdParam}
              avnavId={Number(avnavIdParam)}
              cronId={Number(cronIdParam)}
              workId={Number(selectedWorkstationId)}
              maskType={maskTypeSelected}
              videoFile={uploadedVideoFile}
              videoURL={uploadedVideoURL}
              onUploaded={(file: File, url: string) => {
                setUploadedVideoFile(file);
                setUploadedVideoURL(url);
                {
                  operationRecordedData && operationRecordedData.length > 0
                    ? deleteOpeartionsByAnav()
                    : null;
                }
              }}
              onDeleteSuccess={handleDeleteSuccess}
              onMaskTypechange={handleGlobalMaskTypeChange}
              onVideoDuration={(seconds: number) => {
                setUploadedVideoSeconds(seconds);
              }}
            />
          </>
        );
      case 2:
        return (
          <ClassificationStep
            avnavData={newAvNav ? null : localAvnavData}
            onListChange={refreshOperations}
            videoURL={uploadedVideoURL}
            maskType={maskTypeSelected}
            uploadedVideoSeconds={
              resultAvnav?.videoDuration !== null
                ? resultAvnav?.videoDuration
                : uploadedVideoSeconds
            }
          />
        );
      case 3:
        return <AnalysisStep studyId={Number(avnavIdParam)} />;
      // case 4:
      //   return <div>{t('avnav.stepNavigation.action')} - Conteúdo do Step 4</div>;
      default:
        return <div>Step não encontrado</div>;
    }
  };

  const isCurrentStepValid = validateStep(activeStep.step);

  return (
    data &&
    !isLoading &&
    data.cronoanalysisRequestDto && (
      <FormProvider {...methods}>
        <Container>
          <AvnavHeader
            cronId={cronIdParam}
            workDoc={data.cronoanalysisRequestDto!.worInsDocNumber}
            lob={(data.dataLob * 100).toFixed(0)}
            workstation={
              !!resultAvnav && activeStep.step > 0
                ? `${t('study.dataCollect.post')} ${resultAvnav.workInstruction.workAcronym} - ${resultAvnav.workInstruction.workName}`
                : ''
            }
          />
          <StepNavigation activeStep={activeStep.step} steps={steps} />

          {renderStepContent()}

          <AvnavControl
            onCancel={handleCancel}
            onNext={handleNext}
            onBack={handleBack}
            onSaveDraft={handleSaveDraft}
            onSave={saveChronoanalysisStudy}
            disableNext={!isCurrentStepValid}
            disableBack={activeStep.step === 0}
            activeStep={activeStep.step}
          />
        </Container>
      </FormProvider>
    )
  );
};

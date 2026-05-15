import { Container, Typography } from './styles';
import { useLocation, useOutletContext, useParams } from 'react-router-dom';
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { GetCronoanalysi } from '@/features/Cronoanalysis/services/get-cronoanalysi';
import { EditRequestHeader } from './Header';
import { Card } from '@/components/UI/Card';
import { useTranslation } from 'react-i18next';
import { Box, Divider, FormHelperText, Grid2, TextField } from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
import { requestsUpdateSchema, RequestsUpdateSchema } from '@/features/validations/Request';
import { yupResolver } from '@hookform/resolvers/yup';
import { AlertEnum, ModalFormEnum } from '@/features/Requests/enums';
import { SelectAutocomplete } from '@/components/UI/Autocomplete';
import { useEffect, useMemo, useState } from 'react';
import { handleGetOptions } from '@/utils/handleGetOptionsPaginated';
import {
  GetResponsibles,
  GetResponsiblesParam,
} from '@/features/Responsibles/services/get-responsibles';
import { ResponsibleResponse } from '@/features/Responsibles/types/responsibles';
import { DatePicker } from '@/components/UI/DatePicker';
import { SecondaryProduct } from '@/components/Table/SecondaryProduct';
import { FloatingArea } from '@/components/FloatingArea';
import { Button } from '@/components/UI';
import { AlertEditEnum, AlertExitEnum, ButtonsEnum } from '@/enums';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { putRequest } from '@/features/Requests/services';
import { alert } from '@/store/alert';
import { toast } from 'react-toastify';
import { AutoScrollButton } from '@/components/UI/AutoScrollButton';
import { GetWorkCollect } from '@/services/Recollect/get-recollect-workcollect';
import { TableProps, Table as TableRec } from '@/components/UI/Table';

type ContextType = {
  scrollRef: React.RefObject<HTMLElement>;
};

export const EditRequest = () => {
  const { state } = useLocation();
  const { cronId: paramCronId } = useParams<{ cronId: string }>();
  const { t } = useTranslation();
  const navigate = useSafeNavigate();
  const queryClient = useQueryClient();
  const { scrollRef } = useOutletContext<ContextType>();
  const [workCollect, setWorkCollect] = useState<any>();

  const [searchResposibles, setSearchResposibles] = useState('');

  // cronId pode vir do state ou da URL
  const splitUrl = paramCronId?.split('=')[1];
  const cronIdParam = state?.cronId ?? (splitUrl ? Number(splitUrl) : null);

  const { data: cron, isLoading } = useQuery({
    queryKey: ['Cronoanalysis-One', cronIdParam],
    queryFn: () => GetCronoanalysi({ id: cronIdParam }),
  });

  const {
    control,
    handleSubmit,
    reset,
    getValues,
    trigger,
    formState: { isValid },
  } = useForm<RequestsUpdateSchema>({
    resolver: yupResolver(requestsUpdateSchema),
    mode: 'onChange',
    defaultValues: {
      cronUserId: 0,
      cronDeadLine: '',
      cronDescription: '',
    },
  });

  useEffect(() => {
    if (cron && !isLoading) {
      reset({
        cronUserId: cron.cronUserId,
        cronDeadLine: cron.cronDeadLine,
        cronDescription: cron.cronDescription,
      });
    }
  }, [cron, reset]);

  const {
    data: responsibles,
    isLoading: isLoadingResponsibles,
    isFetchingNextPage: isFetchingNextPageResponsibles,
    fetchNextPage: fetchNextPageResponsibles,
    hasNextPage: hasNextPageResponsibles,
  } = useInfiniteQuery({
    queryKey: ['Responsibles-List', searchResposibles],
    queryFn: ({ pageParam = 0 }) =>
      handleGetOptions<GetResponsiblesParam, ResponsibleResponse>({
        pageParam,
        fetchOptions: GetResponsibles,
        params: { page: pageParam, limit: 10, name: searchResposibles },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => lastPage.nextPage,
  });

  function handleEditSuccess() {
    alert.success(t(AlertEnum.SuccessEdit));
    reset({
      cronUserId: 0,
      cronDeadLine: '',
      cronDescription: '',
    });
    toast.success(t(AlertEnum.SuccessEdit));
    navigate(-1);
  }

  const { mutateAsync: putRequestFn } = useMutation({
    mutationFn: putRequest,
    onSuccess: () => {
      handleEditSuccess();
      queryClient.invalidateQueries({ queryKey: ['Cronoanalysis-List'] });
    },
  });

  function handleOpenAlert() {
    trigger().then((isValid) => {
      if (!isValid) return false;
      alert.confirm(
        AlertEditEnum.Title,
        t(AlertEditEnum.Description),
        handleConfirmSubmit,
        () => null,
        { cancelText: t('common.buttons.continue') }
      );
    });
  }

  function handleConfirmSubmit() {
    handleSubmit(handleUpdate)();
  }

  function handleUpdate(data: RequestsUpdateSchema) {
    putRequestFn({
      cronId: cronIdParam,
      cronUserId: data.cronUserId,
      cronDeadLine: data.cronDeadLine,
      cronDescription: data.cronDescription,
    });
  }

  //Cenário para encerrar a tela
  function handleOpenAlertExit() {
    alert.confirm(AlertExitEnum.Title, t(AlertExitEnum.Description), handleExitAlert, () => null, {
      cancelText: t('common.buttons.continue'),
    });
  }

  function handleExit() {
    reset({
      cronUserId: 0,
      cronDeadLine: '',
      cronDescription: '',
    });
    navigate('/cronoanalysis/list');
  }

  function handleExitAlert() {
    handleExit();
  }

  useEffect(() => {
    fetchWorkCollect();
  }, [cronIdParam]);

  const fetchWorkCollect = async () => {
    if (!cronIdParam) return;

    const response = await GetWorkCollect({ cronId: cronIdParam });
    setWorkCollect(response);
  };

  const headersWorkstation = useMemo<TableProps['headers']>(
    () => [
      {
        children: t('recollection.requestData.tableWorkplaces.position'),
        props: {
          align: 'left',
          sx: { width: '15rem' },
        },
      },
      {
        children: t('recollection.requestData.tableWorkplaces.ativity'),
        props: {
          align: 'left',
        },
      },
      {
        children: t('recollection.requestData.tableWorkplaces.description'),
        props: {
          align: 'left',
        },
      },
    ],
    []
  );

  const tableWorkstationData = useMemo<TableProps['data']>(() => {
    if (!workCollect?.length) return [];

    return workCollect.map((item: any) => [
      {
        children: item.workPosition || '-',
        props: { align: 'left' },
      },
      {
        children: item.workName || '-',
        props: { align: 'left' },
      },
      {
        children: item.workDescription || '-',
        props: { align: 'left' },
      },
    ]);
  }, [workCollect]);

  return (
    cron && (
      <Container style={{ position: 'relative' }}>
        <EditRequestHeader cronoReq={cron} />
        <Card title={t('collect.cards.dataRequest.title')} wrapperStyles={{ marginBottom: '1rem' }}>
          <Grid2 container columnSpacing={3} spacing={4}>
            <Grid2 size={{ md: 4, sm: 6, xs: 12 }}>
              <TextField
                fullWidth
                id="cronBranchId-input"
                label={t(ModalFormEnum.LabelBranch)}
                value={cron ? cron?.center.cenName : ''}
                disabled
                slotProps={{
                  inputLabel: {
                    shrink: !cron ? false : !!cron?.center.cenName,
                  },
                }}
              />
            </Grid2>
            <Grid2 size={{ md: 4, sm: 6, xs: 12 }}>
              <TextField
                fullWidth
                id="cronProductId-input"
                label={t(ModalFormEnum.LabelProduct)}
                value={cron ? cron.product.proCode + ' - ' + cron.product.proName : ''}
                disabled
              />
            </Grid2>
            <Grid2 size={{ md: 4, sm: 6, xs: 12 }}>
              <TextField
                fullWidth
                id="cronWorkInstructionId-input"
                label={t(ModalFormEnum.LabelWorkInstruction)}
                variant="outlined"
                value={cron ? cron.worInsDocNumber : ''}
                disabled
                slotProps={{
                  inputLabel: {
                    shrink: !cron ? false : !!cron?.worInsDocNumber,
                  },
                }}
              />
            </Grid2>
            <Grid2 size={{ md: 4, sm: 6, xs: 12 }}>
              <TextField
                fullWidth
                id="worInsReviewNumber-input"
                label={t(ModalFormEnum.LabelITReview)}
                value={cron ? cron.worInsReviewNumber : ''}
                disabled
              />
            </Grid2>
            <Grid2 size={{ md: 4, sm: 6, xs: 12 }}>
              <SelectAutocomplete<RequestsUpdateSchema>
                id="responsible-autocomplete"
                control={control}
                controlName="cronUserId"
                label={t(ModalFormEnum.LabelResponsible)}
                onInputChange={(value) => setSearchResposibles(value)}
                value={searchResposibles}
                hasCleanButton={true}
                noOptionsText={
                  !isLoadingResponsibles ? t('common.feedbacks.noOptions') : 'Buscando'
                }
                freeSolo={isLoadingResponsibles}
                formatData={{ replace: { pattern: /^\s+/ } }}
                pagination={{
                  onLoadMore: fetchNextPageResponsibles,
                  hasMoreData: hasNextPageResponsibles,
                  isLoading: isLoadingResponsibles || isFetchingNextPageResponsibles,
                }}
                options={
                  responsibles?.pages?.flatMap((page: any) =>
                    page.data.map((item: ResponsibleResponse) => ({
                      value: item.keyUseId,
                      text: `${item.keyUseName}`,
                    }))
                  ) || []
                }
              />
            </Grid2>
            <Grid2 size={{ md: 4, sm: 6, xs: 12 }}>
              <DatePicker<RequestsUpdateSchema>
                controlId="deadline-date-datepicker"
                control={control}
                controlName="cronDeadLine"
                label={t(ModalFormEnum.LabelDeadline)}
              />
            </Grid2>
            {workCollect?.length > 0 && (
              <>
                <Grid2 size={12} sx={{ marginBottom: '1rem', marginTop: '-1.6rem' }}>
                  <TextField
                    fullWidth
                    id="cron-revision"
                    label="Revisão da Cronoanálise"
                    value={cron ? cron.cronStudyReview : ''}
                    disabled
                  />
                </Grid2>
              </>
            )}
          </Grid2>
          {workCollect?.length > 0 && cron?.cronIdOrigin !== null && (
            <>
              <Typography>{t('recollection.requestData.workplace')}</Typography>
              <Box
                sx={{
                  boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12)',
                  marginBottom: '1rem',
                }}
              >
                <TableRec
                  headers={headersWorkstation}
                  data={tableWorkstationData}
                  isLoading={!workCollect}
                />
              </Box>
            </>
          )}
          <SecondaryProduct noMargin idWorkInstruction={cron.cronWorkstationId} />
          <Box sx={{ marginTop: '2rem' }}>
            <Controller
              name="cronDescription"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  fullWidth
                  id="description-input"
                  value={field.value || ''}
                  error={!!fieldState.error}
                  onChange={(event) => field.onChange(event.target.value)}
                  label={t(ModalFormEnum.LabelDescriptionRequest)}
                  multiline
                  rows={3}
                  variant="outlined"
                  inputProps={{
                    maxLength: 250,
                  }}
                  helperText={
                    <>
                      <FormHelperText>
                        <Grid2 container spacing={4} sx={{ flexGrow: 1 }}>
                          <Grid2 size={6} sx={{ textAlign: 'left' }}>
                            {!!fieldState.error && t(fieldState.error?.message as string)}
                          </Grid2>
                          <Grid2 size={6} sx={{ textAlign: 'right' }}>
                            {`${getValues('cronDescription')?.length}/${250}`}
                          </Grid2>
                        </Grid2>
                      </FormHelperText>
                    </>
                  }
                />
              )}
            />
          </Box>
        </Card>
        <FloatingArea>
          <Button
            buttonType="simple"
            variant="outlined"
            onClick={handleOpenAlertExit}
            sx={{ margin: 'auto 0' }}
          >
            {t(ButtonsEnum.Cancel)}
          </Button>
          <Divider orientation="vertical" />
          <Button
            buttonType="simple"
            variant="contained"
            disabled={!isValid}
            onClick={handleOpenAlert}
            sx={{ margin: 'auto 0' }}
          >
            {t(ButtonsEnum.Save)}
          </Button>
        </FloatingArea>
        <AutoScrollButton scrollRef={scrollRef} />
      </Container>
    )
  );
};

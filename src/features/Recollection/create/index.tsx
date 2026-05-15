import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { Container } from './styles';
import { Header } from '@/components/UI/Header';
import { useTranslation } from 'react-i18next';
import { Box, FormHelperText, Grid2, TextField } from '@mui/material';
import { Card } from '@/components/UI/Card';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { Input } from '@/components/UI/Input';
import { SelectAutocomplete } from '@/components/UI/Autocomplete';
import { DatePicker } from '@/components/UI/DatePicker';
import { SecondaryProduct } from '@/components/Table/SecondaryProduct';
import { GetStudy } from '@/features/StudyValidation/components/Study/services/get-study';
import { useQuery } from '@tanstack/react-query';
import { BoxGroup } from '@/components/FloatingArea';
import { Button } from '@/components/UI';
import { yupResolver } from '@hookform/resolvers/yup';
import { RecollectionSchema, recollectionSchema } from '@/features/validations/Recollection';
import { useLocation, useSearchParams } from 'react-router-dom';
import { GetWorkstation } from '@/services/AvNav/get-workstations';
import { useInfiniteQuery } from '@tanstack/react-query';
import { handleGetOptions } from '@/utils/handleGetOptionsPaginated';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GetResponsibles } from '@/features/Responsibles/services/get-responsibles';
import { GetResponsiblesParam } from '@/services/Cronoanalysis/get-responsibles';
import { ResponsibleResponse } from '@/features/Responsibles/types/responsibles';
import { SelectMultiple } from '@/components/UI/SelectMultiple';
import { saveCronoanalysisRecollect } from '@/services/AvNav/post-chronoanalysis-recollect';
import { toast } from 'react-toastify';
import { alert } from '@/store/alert';
// import { FilterProps } from '@/@types/filter';
import { GetCronReview } from '@/services/Recollect/get-cronReview-workcollect';
import { useDebounce } from '@/hooks/useDebounce';
import { DataValidationsEnum } from '@/features/WorkInstructions/Form/enums';

export const RecollectionCreate = () => {
  const { t } = useTranslation();
  const navigate = useSafeNavigate();
  const [cronParams] = useSearchParams();
  const { state } = useLocation();

  const [searchResposibles, setSearchResposibles] = useState('');
  const [fromInputReviewNumber, setFromInputReviewNumber] = useState('');

  const cronIdParam = cronParams.get('cronId') ?? state?.cronId;
  const workIdParam = cronParams.get('cronWorkstationId') ?? state?.cronWorkstationId;
  // const respIdParam = cronParams.get('cronRespId') ?? state?.cronRespId;

  const { data } = useQuery({
    queryKey: ['Study-Validation', cronIdParam],
    queryFn: () => GetStudy({ id: cronIdParam }),
  });

  const { data: workstations = [] } = useQuery({
    queryKey: ['Workstation-List', cronIdParam],
    queryFn: () => GetWorkstation({ cronId: cronIdParam }),
    enabled: !!cronIdParam,
  });

  const workstationOptions = useMemo(
    () =>
      workstations.map((item: any) => ({
        value: Number(item.workstationId),
        // value: item.id ,
        text: item.name,
        workstationItem: item,
      })),
    [workstations]
  );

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

  const responsibleOptions =
    responsibles?.pages.flatMap((page: any) =>
      page.data.map((item: ResponsibleResponse) => ({
        value: item.keyUseId,
        text: item.keyUseName,
        responsibleItem: item,
      }))
    ) || [];

  const methods = useForm<RecollectionSchema>({
    resolver: yupResolver(recollectionSchema),
    mode: 'onChange',
    values: {
      cronBranchId: data ? data.busName : '',
      cronProductId: data ? data.cronProduct : '',
      cronWorkInstructionId: data ? String(data.worInsDocNumber) : '',
      itRevision: data ? String(data.worInsReviewNumber) : '',
      cronUserId: 0,
      cronDeadLine: '',
      cronRevison: '',
      cronWorkstationId: [],
      cronDescription: '',
      owner: data ? data?.cronoanalysisRequestDto?.owner.keyUseId : 0,
    },
  });

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    setValue,
    getValues,
    watch,
    setError,
    clearErrors,
  } = methods;

  const onSubmit = async (data: RecollectionSchema) => {
    const payload = {
      userId: data.cronUserId,
      description: data.cronDescription,
      deadLine: new Date(data.cronDeadLine).toISOString(),
      workstations: data.cronWorkstationId,
      studyReview: Number(data.cronRevison),
      idOrigin: Number(cronIdParam),
      owner: data.cronUserId,
    };

    try {
      await saveCronoanalysisRecollect(payload);

      toast.success(t('recollection.requestData.alert.sucess'));
      navigate('/cronoanalysis/list');
    } catch (error) {
      toast.error(t('recollection.requestData.alert.error'));
      console.error('Erro ao salvar recollect:', error);
    }
  };

  const handleAlert = async (value: any) => {
    const result = workstations.find((item) => item.id === value.workstationItem.isAvnav.workId);
    const removeLastSelected = () => {
      const currentValues = getValues('cronWorkstationId') || [];

      const newValues = currentValues.filter((item: any) => item !== value.value);
      setValue('cronWorkstationId', newValues, {
        shouldValidate: true,
        shouldDirty: true,
      });
    };
    if (result?.isAvnav?.status === 1) {
      alert.confirm(
        `${t('recollection.requestData.alert.draft.title')}`,
        `${t('recollection.requestData.alert.draft.subTitle')}`,
        () => {},
        () => {
          removeLastSelected();
        },
        { cancelText: `${t('recollection.requestData.alert.no')}` }
      );
    }
    if (result?.isAvnav?.status === 3) {
      alert.confirm(
        `${t('recollection.requestData.alert.realized.title')}`,
        `${t('recollection.requestData.alert.realized.subTitle')}`,
        () => {},
        () => {
          removeLastSelected();
        },
        { cancelText: `${t('recollection.requestData.alert.no')}` }
      );
    }
  };

  const inputReviewCrono = watch('cronRevison');

  const handleValidationReviewCrono = useCallback(
    async (cronId: number) => {
      if (!inputReviewCrono) {
        clearErrors('cronRevison');
        return;
      }

      try {
        const numberReview = await GetCronReview({ cronId });

        if (!Number.isNaN(inputReviewCrono) && inputReviewCrono <= numberReview) {
          setError('cronRevison', {
            type: 'manual',
            message: DataValidationsEnum.Duplicated,
          });
        }

        return;
      } catch (error) {
        console.error('A error ocorrued when check review crono number', error);
      }
    },
    [inputReviewCrono, setError, clearErrors]
  );

  const debounceReviewCrono = useDebounce(handleValidationReviewCrono, 100, [
    handleValidationReviewCrono,
  ]);

  useEffect(() => {
    const hasSearchData = fromInputReviewNumber !== '';

    if (hasSearchData) debounceReviewCrono(cronIdParam);
  }, [fromInputReviewNumber]);

  const hasSetResponsible = useRef(false);

  useEffect(() => {
    if (hasSetResponsible.current) return;

    const ownerId = data?.cronoanalysisRequestDto?.owner?.keyUseId;
    if (!ownerId) return;
    if (!responsibleOptions.length) return;

    const selected = responsibleOptions.find((opt) => opt.value === ownerId);

    if (selected) {
      setValue('cronUserId', selected.value, {
        shouldValidate: true,
        shouldDirty: false,
      });

      hasSetResponsible.current = true;
    }
  }, [responsibleOptions, data, setValue]);

  useEffect(() => {
    if (!workIdParam || !workstationOptions.length) return;

    const selected = workstationOptions.find(
      (opt) => Number(opt.workstationItem.id) === Number(workIdParam)
    );

    if (selected) {
      setValue('cronWorkstationId', [selected.value], {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  }, [workIdParam, workstationOptions, setValue]);

  return (
    <FormProvider {...methods}>
      <Container>
        <Header
          title={t('recollection.title')}
          breadcrumbs={[
            {
              type: 'nav',
              title: t('collect.header.project'),
              href: '#',
              onClick: () => navigate(-1),
            },
            { type: 'current', title: t('recollection.title') },
          ]}
        ></Header>
        <Card accordion={false} title={t('recollection.requestData.title')}>
          <Grid2 container columnSpacing={3} rowSpacing={2}>
            {/* Centro */}
            <Grid2 size={4}>
              <Input<RecollectionSchema>
                id="cronBranchId"
                control={control}
                controlName="cronBranchId"
                label={t('recollection.requestData.form.center')}
                disabled
              />
            </Grid2>

            {/* Produto principal */}
            <Grid2 size={4}>
              <Input<RecollectionSchema>
                id="product-main"
                control={control}
                controlName="cronProductId"
                label={t('recollection.requestData.form.mainProduct')}
                disabled
              />
            </Grid2>

            {/* Instrução de trabalho */}
            <Grid2 size={4}>
              <Input<RecollectionSchema>
                id="instruction"
                control={control}
                controlName="cronWorkInstructionId"
                label={t('recollection.requestData.form.workInstruction')}
                disabled
              />
            </Grid2>

            {/* Revisão da IT */}
            <Grid2 size={4}>
              <Input<RecollectionSchema>
                id="revision-it"
                control={control}
                controlName="itRevision"
                label={t('recollection.requestData.form.itReview')}
                disabled
              />
            </Grid2>

            {/* Responsável */}
            <Grid2 size={4}>
              <SelectAutocomplete<RecollectionSchema>
                id="responsible"
                control={control}
                controlName="cronUserId"
                label={t('recollection.requestData.form.responsible')}
                noOptionsText={!isLoadingResponsibles ? 'No data' : 'Buscando'}
                freeSolo={isLoadingResponsibles}
                pagination={{
                  onLoadMore: fetchNextPageResponsibles,
                  hasMoreData: hasNextPageResponsibles,
                  isLoading: isLoadingResponsibles || isFetchingNextPageResponsibles,
                }}
                onInputChange={(value) => setSearchResposibles(value)}
                options={responsibleOptions}
                hasCleanButton
                // onChangeAutocomplete={(value, option) => {
                //   console.log('Responsável selecionado:', value, option);
                // }}
              />
            </Grid2>

            {/* Data limite */}
            <Grid2 size={4}>
              <DatePicker<RecollectionSchema>
                controlId="deadline"
                control={control}
                controlName="cronDeadLine"
                label={t('recollection.requestData.form.deadline')}
              />
            </Grid2>

            {/* Revisão da Cronoanálise */}
            <Grid2 size={4}>
              <Input<RecollectionSchema>
                id="cron-revision"
                control={control}
                controlName="cronRevison"
                label={t('recollection.requestData.form.cronoReview')}
                hasCleanButton
                onError={() => (
                  <>
                    <p>{methods.formState.errors.cronRevison?.message}</p>
                  </>
                )}
                slotProps={{
                  input: {
                    inputMode: 'numeric',
                    pattern: '[0-9]*',
                    onInput: (e: React.FormEvent<HTMLInputElement>) => {
                      e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '');
                    },
                  },
                }}
                inputProps={{ maxLength: 100 }}
                onInputChange={(value) => setFromInputReviewNumber(value)}
              />
            </Grid2>

            {/* Posto de trabalho */}
            <Grid2 size={8}>
              <SelectMultiple<RecollectionSchema>
                id="workstation"
                control={control}
                controlName="cronWorkstationId"
                label={t('recollection.requestData.form.post')}
                canShowTags
                options={workstationOptions}
                onChangeAutocomplete={(value, option) => {
                  if (!option || option.length === 0) return;
                  const lastOption = option[option.length - 1];
                  console.log('Selecionado value:', value);
                  if (lastOption?.workstationItem?.isAvnav) {
                    handleAlert(lastOption);
                  }
                }}
              />
            </Grid2>
          </Grid2>
          {data?.cronoanalysisRequestDto?.cronWorkstationId && (
            <SecondaryProduct idWorkInstruction={data.cronoanalysisRequestDto.cronWorkstationId} />
          )}
          <Grid2 size={12} sx={{ marginTop: '2rem' }}>
            <Controller
              name="cronDescription"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  fullWidth
                  id="description-input"
                  label={t('recollection.requestData.form.description')}
                  multiline
                  error={!!fieldState.error}
                  rows={3}
                  variant="outlined"
                  inputProps={{ maxLength: 250 }}
                  helperText={
                    <FormHelperText>
                      <Grid2 container spacing={4}>
                        <Grid2 size={6}>
                          {!!fieldState.error && t(fieldState.error?.message as string)}
                        </Grid2>
                        <Grid2 size={6} sx={{ textAlign: 'right' }}>
                          {`${field.value?.length || 0}/250`}
                        </Grid2>
                      </Grid2>
                    </FormHelperText>
                  }
                />
              )}
            />
          </Grid2>
        </Card>
        <Box sx={{ marginTop: '.8rem' }}>
          <BoxGroup sx={{ padding: '16px 64px' }}>
            <Button onClick={() => navigate(-1)} variant="outlined">
              {t('recollection.requestData.bt.cancel')}
            </Button>
            <Button
              variant="contained"
              type="button"
              disabled={!isValid || !!errors.cronRevison}
              onClick={handleSubmit(onSubmit)}
            >
              {t('recollection.requestData.bt.save')}
            </Button>
          </BoxGroup>
        </Box>
      </Container>
    </FormProvider>
  );
};

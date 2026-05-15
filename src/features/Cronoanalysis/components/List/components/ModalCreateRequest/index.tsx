import { useEffect, useState } from 'react';

import {
  Box,
  FormControl,
  FormHelperText,
  Grid2,
  InputLabel,
  Select,
  TextField,
} from '@mui/material';
import dayjs from 'dayjs';
import 'dayjs/locale/pt-br';

import { DatePicker } from '@/components/UI/DatePicker';

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Controller, useFormContext, useWatch } from 'react-hook-form';

import { postRequest } from '@/services/Cronoanalysis/post-requests';
import { RequestsSchema } from '@features/validations/Request';

import { alert } from '@store/alert';

import { AlertCreateEnum } from '@/enums/alerts';
import { AlertEnum, ModalFormEnum } from '@/features/Requests/enums';

import { MenuItem } from '@/components/Menu/MenuItem';
import { Container, Form, Title } from './styles';

import { Button } from '@/components/UI';
import { SelectAutocomplete } from '@/components/UI/Autocomplete';
import { Input } from '@/components/UI/Input';
import { ButtonsEnum } from '@/enums/button';
import { GetFilials } from '@/features/Filials/services/get-filials';
import { FilialResponse } from '@/features/Filials/types/filials';
import { GetInstructions } from '@/features/Instructions/services/get-instructions';
import { InstructionResponse } from '@/features/Instructions/types/instructions';
import { GetProduct } from '@/features/Products/services/get-product';
import { GetProducts, GetProductsParam } from '@/features/Products/services/get-products';
import { ProductResponse } from '@/features/Products/types/products';
import { FeedbackEnum } from '@/features/Requests/enums/feedback';
import {
  GetResponsibles,
  GetResponsiblesParam,
} from '@/features/Responsibles/services/get-responsibles';
import { ResponsibleResponse } from '@/features/Responsibles/types/responsibles';
import { handleGetOptions } from '@/utils/handleGetOptionsPaginated';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/UI/Card';
import { BoxGroup } from '@/components/FloatingArea';
import { SecondaryProduct } from '@/components/Table/SecondaryProduct';
import { useOutletContext } from 'react-router-dom';
import { AutoScrollButton } from '@/components/UI/AutoScrollButton';

type ContextType = {
  scrollRef: React.RefObject<HTMLElement>;
};

function ClearManualErrorsEffect() {
  const { clearErrors } = useFormContext();

  const cronBranchId = useWatch({ name: 'cronBranchId' });
  const cronWorkInstructionId = useWatch({ name: 'cronWorkInstructionId' });
  const cronProductId = useWatch({ name: 'cronProductId' });
  const cronUserId = useWatch({ name: 'cronUserId' });
  const cronDeadLine = useWatch({ name: 'cronDeadLine' });
  const cronDescription = useWatch({ name: 'cronDescription' });

  useEffect(() => {
    if (cronBranchId) {
      clearErrors('cronBranchId');
    }
  }, [cronBranchId]);

  useEffect(() => {
    if (cronWorkInstructionId && cronWorkInstructionId != 0) {
      clearErrors('cronWorkInstructionId');
    }
  }, [cronWorkInstructionId]);

  useEffect(() => {
    if (cronProductId) {
      clearErrors('cronProductId');
    }
  }, [cronProductId]);

  useEffect(() => {
    if (cronUserId) {
      clearErrors('cronUserId');
    }
  }, [cronUserId]);

  useEffect(() => {
    if (cronDeadLine) {
      clearErrors('cronDeadLine');
    }
  }, [cronDeadLine]);

  useEffect(() => {
    if (cronDescription && cronDescription.trim().length > 0) {
      clearErrors('cronDescription');
    }
  }, [cronDescription]);

  return null;
}

type Props = {
  isOpen: boolean;
  handleClose: () => void;
  handleSuccess: () => void;
};

export function ModalCreateRequests({ isOpen, handleClose, handleSuccess }: Props) {
  const { t } = useTranslation();
  const [_, setInputValue] = useState('');
  const [searchProducts, setSearchProducts] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [searchResposibles, setSearchResposibles] = useState('');
  const [instructions, setInstructions] = useState<InstructionResponse[]>([]);
  const { scrollRef } = useOutletContext<ContextType>();

  const queryClient = useQueryClient();

  function handleOpenAlert() {
    trigger().then(async (isValid) => {
      if (!isValid) {
        return false;
      }
      let textConfirm;
      if (
        getValues('cronWorkInstructionId').toString().length > 0 &&
        getValues('cronRevisionVersion')
      ) {
        textConfirm = `${t('requests.alerts.success.warning.description')} ${selectedProduct}. ${t('requests.alerts.success.warning.continue')}`;
      }
      alert.confirm(
        AlertCreateEnum.Title,
        textConfirm || AlertCreateEnum.Description,
        handleConfirmSubmit,
        handleCloseAlert
      );
    });
  }
  function handleCloseAlert() {
    // setOpenAlertFinish(false);
  }

  function handleOpenAlertExit() {
    alert.confirm(
      t('common.alerts.exit.title'),
      t('common.alerts.exit.description'),
      handleExitAlert,
      handleCloseAlertExit,
      { cancelText: t('common.buttons.continue') }
    );
  }
  function handleCloseAlertExit() {
    // setOpenAlertExit(false);
  }

  const { data: resultFilials } = useQuery({
    queryKey: [],
    queryFn: () => GetFilials(),
  });

  const {
    data: products,
    isLoading: isLoadingProducts,
    isFetchingNextPage: isFetchingNextPageProducts,
    fetchNextPage: fetchNextPageProducts,
    hasNextPage: hasNextPageProducts,
  } = useInfiniteQuery({
    queryKey: ['Products-List', searchProducts],
    queryFn: ({ pageParam = 0 }) =>
      handleGetOptions<GetProductsParam, ProductResponse>({
        pageParam,
        fetchOptions: GetProducts,
        params: { page: pageParam, limit: 10, product: searchProducts },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => lastPage.nextPage,
  });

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

  const {
    control,
    setError,
    handleSubmit,
    getValues,
    setValue,
    reset,
    trigger,
    resetField,
    register,
    formState: { errors },
  } = useFormContext<RequestsSchema>();

  useEffect(() => {
    register('cronBranchId');
    register('cronWorkInstructionId');
    register('cronProductId');
    register('cronUserId');
    register('cronDeadLine');
    register('cronDescription');
  }, []);

  useEffect(() => {
    reset({
      cronBranchId: undefined,
      cronWorkInstructionId: undefined,
      cronProductId: undefined,
      cronRevisionVersion: '',
      cronUserId: undefined,
      cronDeadLine: '',
      cronDescription: '',
    });
  }, []);

  function handleInvalidateQueries() {
    queryClient.removeQueries({ queryKey: ['Responsibles-List'] });
  }

  function handleExit() {
    reset({
      cronBranchId: 0,
      cronWorkInstructionId: 0,
      cronProductId: 0,
      cronRevisionVersion: '',
      cronUserId: 0,
      cronDeadLine: '',
      cronDescription: '',
    });
    setSearchProducts('');
    setSearchResposibles('');
    setInstructions([]);

    queryClient.removeQueries({ queryKey: ['Products-List'] });
    queryClient.removeQueries({ queryKey: ['Responsibles-List'] });

    handleClose();
  }

  function handleExitAlert() {
    handleExit();
    handleCloseAlertExit();
  }

  function handleCreateSuccess() {
    handleInvalidateQueries();
    queryClient.invalidateQueries({ queryKey: ['Cronoanalysis-List'] });
    alert.success(t(AlertEnum.SuccessCreate));
    handleSuccess();
  }

  const { mutateAsync: postRequestFn } = useMutation({
    mutationFn: postRequest,
    onSuccess: () => {
      handleCreateSuccess();
      setInstructions([]);
    },
  });

  function handleConfirmSubmit() {
    handleCloseAlert();
    handleSubmit(handleCreate)();
  }

  function handleCreate(data: RequestsSchema) {
    postRequestFn({
      cronBusinessUnitId: data.cronBranchId,
      cronProductId: data.cronProductId,
      cronWorkstationId: data.cronWorkInstructionId,
      cronUserId: data.cronUserId,
      cronDeadLine: data.cronDeadLine,
      cronDescription: data.cronDescription,
    });
    handleExit();
  }

  function catchValidateForm() {
    const requiredFields: Array<keyof RequestsSchema> = [
      'worInsStatus',
      'cronBranchId',
      'cronWorkInstructionId',
      'cronProductId',
      'cronRevisionVersion',
      'cronUserId',
      'cronDeadLine',
      'cronDescription',
    ];
    const values = getValues();

    return requiredFields.some((field) => {
      const value = values[field];
      if (field === 'cronDeadLine' && value !== false && value !== true)
        return dayjs(value).isValid();
      else if (value && value.toString().length > 0) return true;
    });
  }

  function handleCloseModal() {
    if (catchValidateForm()) return handleOpenAlertExit();
    handleClose();
  }

  const fetchInstructions = async (codProd: string) => {
    const response = await GetInstructions({ codProd });
    return response.data;
  };

  const selectedInstruction = useWatch({
    control,
    name: 'cronWorkInstructionId',
  });

  useEffect(() => {
    if (!selectedInstruction) return;

    const selected = instructions.find((i) => i.worInsId === selectedInstruction);
    if (!selected) return;

    const currentRevision = getValues('cronRevisionVersion');
    const currentStatus = getValues('worInsStatus');

    const newRevision = selected.worInsReviewNumber.toString();
    const newStatus = selected.worInsStatus ?? false;

    (async () => {
      let shouldTrigger = false;

      if (currentRevision !== newRevision) {
        setValue('cronRevisionVersion', newRevision);
        shouldTrigger = true;
        console.log('caiu 01');
      }

      if (currentStatus !== newStatus) {
        setValue('worInsStatus', newStatus);
        shouldTrigger = true;
        console.log('caiu 02');
      }

      if (shouldTrigger) {
        await trigger('cronRevisionVersion');
        console.log('caiu 03');
      }
    })();
  }, [selectedInstruction, instructions]);

  const selectedProductId = useWatch({
    control,
    name: 'cronProductId',
  });

  const watchedInstructionId = useWatch({
    control,
    name: 'cronWorkInstructionId',
  });

  useEffect(() => {
    if (!selectedProductId) {
      resetField('cronWorkInstructionId');
      resetField('cronRevisionVersion');
      setInstructions([]);
    }
  }, [selectedProductId]);

  useEffect(() => {
    console.log('Valor atual de cronWorkInstructionId:', watchedInstructionId);
  }, [watchedInstructionId]);

  if (!isOpen) return null; // ← isso evita exibir o formulário
  return (
    <Container style={{ position: 'relative' }}>
      <ClearManualErrorsEffect />
      <Box sx={{ paddingBottom: '1rem' }}>
        <Card>
          <Form>
            <Title>{t('collect.cards.dataRequest.title')}</Title>
            <Grid2 container columnSpacing={3}>
              <Grid2 size={4}>
                <Controller
                  name="cronBranchId"
                  control={control}
                  render={({ field, fieldState }) => (
                    <FormControl fullWidth error={fieldState.invalid}>
                      <InputLabel id="filial-label">{t(ModalFormEnum.LabelBranch)}</InputLabel>
                      <Select
                        {...field}
                        labelId="filial-label"
                        id="filial"
                        label={t(ModalFormEnum.LabelBranch)}
                        value={field.value || ''}
                        error={!!errors.cronBranchId}
                        sx={{
                          '& p.Mui-error': {
                            fontSize: '.75rem',
                            fontWeight: 700,
                            lineHeight: '130%',
                          },
                        }}
                      >
                        {resultFilials?.data?.map((filial: FilialResponse) => (
                          <MenuItem value={filial.cenId} key={filial.cenId}>
                            {filial.cenName}
                          </MenuItem>
                        ))}
                      </Select>
                      <FormHelperText error>
                        {t(fieldState.error?.message as string)}
                      </FormHelperText>
                    </FormControl>
                  )}
                />
              </Grid2>
              <Grid2 size={4}>
                <SelectAutocomplete<RequestsSchema>
                  id="product-autocomplete"
                  control={control}
                  controlName="cronProductId"
                  label={t(ModalFormEnum.LabelProduct)}
                  onInputChange={(value) => setSearchProducts(value)}
                  value={searchProducts}
                  hasCleanButton={true}
                  noOptionsText={!isLoadingProducts ? t('common.feedbacks.noOptions') : 'Buscando'}
                  freeSolo={isLoadingProducts}
                  formatData={{ replace: { pattern: /^\s+/ } }}
                  pagination={{
                    onLoadMore: fetchNextPageProducts,
                    hasMoreData: hasNextPageProducts,
                    isLoading: isLoadingProducts || isFetchingNextPageProducts,
                  }}
                  options={
                    products?.pages?.flatMap((page: any) =>
                      page.data.map((item: ProductResponse) => ({
                        value: item.proId,
                        text: `${item.proCode} - ${item.proName}`,
                      }))
                    ) || []
                  }
                  onChangeAutocomplete={async (value: any) => {
                    // field.onChange(value?.proId || null);
                    if (value > 0) {
                      await GetProduct({ id: value }).then(async (res) => {
                        resetField('cronWorkInstructionId');
                        resetField('cronRevisionVersion');
                        let workInstrctions = await fetchInstructions(res.proCode);
                        if (workInstrctions.length == 0) {
                          setError('cronWorkInstructionId', {
                            type: 'manual',
                            message: FeedbackEnum.NotFound,
                          });
                        }
                        setInstructions(workInstrctions);
                        setSelectedProduct(res.proCode + ' - ' + res.proName);
                      });
                      // setValue('cronRevisionVersion', newRevision);
                    } else {
                      setInputValue('');
                      setValue('cronWorkInstructionId', 0, { shouldValidate: true });
                      resetField('cronRevisionVersion');
                    }
                  }}
                />
              </Grid2>
              <Grid2 size={4}>
                <Controller
                  name="cronWorkInstructionId"
                  control={control}
                  render={({ field, fieldState }) => (
                    <FormControl error={fieldState.invalid} fullWidth>
                      <InputLabel id="instructions-label">
                        {t(ModalFormEnum.LabelWorkInstruction)}
                      </InputLabel>
                      <Select
                        {...field}
                        labelId="instructions-label"
                        id="instructions"
                        label={t(ModalFormEnum.LabelWorkInstruction)}
                        value={field.value || ''}
                        disabled={instructions.length === 0}
                      >
                        {instructions.map((instruction) => (
                          <MenuItem key={instruction.worInsId} value={instruction.worInsId}>
                            {instruction.worInsDocNumber}
                          </MenuItem>
                        ))}
                      </Select>
                      <FormHelperText error>
                        {t(fieldState.error?.message as string)}
                      </FormHelperText>
                    </FormControl>
                  )}
                />
              </Grid2>
              <Grid2 size={4}>
                <Input<RequestsSchema>
                  id="revision-input"
                  control={control}
                  controlName="cronRevisionVersion"
                  label={t(ModalFormEnum.LabelITReview)}
                  value={getValues('cronRevisionVersion') || ''}
                  disabled
                />
              </Grid2>
              <Grid2 size={4}>
                <SelectAutocomplete<RequestsSchema>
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
              <Grid2 size={4}>
                <DatePicker<RequestsSchema>
                  controlId="deadline-date-datepicker"
                  control={control}
                  controlName="cronDeadLine"
                  label={t(ModalFormEnum.LabelDeadline)}
                />
              </Grid2>
              {watchedInstructionId && watchedInstructionId > 0 && (
                <SecondaryProduct noMargin idWorkInstruction={watchedInstructionId} />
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
              </Grid2>
            </Grid2>
          </Form>
        </Card>
      </Box>
      <BoxGroup sx={{ padding: '16px 64px' }}>
        <Button onClick={handleCloseModal} variant="outlined">
          {t(ButtonsEnum.Cancel)}
        </Button>
        <Button variant="contained" type="button" onClick={handleOpenAlert}>
          {t(ButtonsEnum.Save)}
        </Button>
      </BoxGroup>
      <AutoScrollButton scrollRef={scrollRef} />
    </Container>
  );
}

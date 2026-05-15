import { AxiosError } from 'axios';
import { useEffect, useState } from 'react';

import {
  Autocomplete,
  Backdrop,
  Divider,
  Fade,
  FormControl,
  FormHelperText,
  Grid2,
  InputLabel,
  Modal,
  Select,
  Stack,
  TextField,
} from '@mui/material';

import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ptBR } from '@mui/x-date-pickers/locales';
import dayjs from 'dayjs';
import 'dayjs/locale/pt-br';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Controller, useFormContext, useWatch } from 'react-hook-form';

import { postRequest } from '@/services/Cronoanalysis/post-requests';
import { RequestsSchema } from '@features/validations/Request';

import { alert } from '@store/alert';

import { AlertCreateEnum, AlertExitEnum } from '@/enums/alerts';
import {
  AlertEnum,
  ModalFormEnum,
  ModalTitleEnum,
  ValidationFormEnum,
} from '@/features/Requests/enums';

import { MenuItem } from '@/components/Menu/MenuItem';
import { BoxModal, Form, Title } from './styles';

import { Button } from '@/components/UI';
import { ButtonsEnum } from '@/enums/button';
import { GetFilials } from '@/features/Filials/services/get-filials';
import { GetInstructions } from '@/features/Instructions/services/get-instructions';
import { InstructionResponse } from '@/features/Instructions/types/instructions';
import { GetProducts } from '@/features/Products/services/get-products';
import { ProductResponse } from '@/features/Products/types/products';
import { FeedbackEnum } from '@/features/Requests/enums/feedback';
import { GetResponsibles } from '@/features/Responsibles/services/get-responsibles';
import { useTranslation } from 'react-i18next';

type Props = {
  isOpen: boolean;
  handleClose: () => void;
  handleSuccess: () => void;
};

interface ErrorResponse {
  message: string;
}

export function ModalCreateRequests({ isOpen, handleClose, handleSuccess }: Props) {
  const { t } = useTranslation();
  const [openAlertFinish, setOpenAlertFinish] = useState(false);
  const [openAlertExit, setOpenAlertExit] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isLoadingProdut, setIsLoadingProdut] = useState(true);

  const [products, setProducts] = useState<ProductResponse[]>([]);
  const [instructions, setInstructions] = useState<InstructionResponse[]>([]);
  const today = dayjs().startOf('day');

  function handleOpenAlert() {
    trigger().then((isValid) => {
      if (!isValid) return false;
      let textConfirm;
      if (
        getValues('cronWorkInstructionId').toString().length > 0 &&
        getValues('cronRevisionVersion')
      ) {
        const instructionName = instructions.find(
          (i) => i.worInsId === getValues('cronWorkInstructionId')
        )?.worInsDocNumber;
        textConfirm = `Esta solicitação será criada para a instrução de trabalho ${instructionName}, revisão ${getValues('cronRevisionVersion')}. Deseja continuar?`;
      }
      alert.confirm(
        AlertCreateEnum.Title,
        textConfirm || AlertCreateEnum.Description,
        handleConfirmSubmit,
        handleCloseAlert
      );
      setOpenAlertFinish(true);
    });
  }
  function handleCloseAlert() {
    setOpenAlertFinish(false);
  }

  function handleOpenAlertExit() {
    alert.confirm(
      AlertExitEnum.Title,
      AlertExitEnum.Description,
      handleExitAlert,
      handleCloseAlertExit,
      { cancelText: ButtonsEnum.Continue }
    );
    setOpenAlertExit(true);
  }
  function handleCloseAlertExit() {
    setOpenAlertExit(false);
  }

  const { data: resultFilials } = useQuery({
    queryKey: [],
    queryFn: () => GetFilials(),
  });
  const { data: resultResponsibles } = useQuery({
    queryKey: ['Responsibles-List'],
    queryFn: () => GetResponsibles({ limit: 100, page: 1, name: '' }),
  });

  const queryClient = useQueryClient();
  const {
    control,
    setError,
    handleSubmit,
    getValues,
    setValue,
    reset,
    trigger,
    resetField,
    formState: { isSubmitting, errors },
  } = useFormContext<RequestsSchema>();

  function handleInvalidateQueries() {
    queryClient.invalidateQueries({ queryKey: ['Request-List'] });
  }

  function handleExit() {
    reset({
      cronBranchId: 0,
      cronWorkInstructionId: 0,
      cronProductId: 0,
      cronRevisionVersion: '',
      cronUserId: 0,
      cronDeadLine: '',
    });
    setInstructions([]);
    handleClose();
  }

  function handleExitAlert() {
    handleExit();
    handleCloseAlertExit();
  }

  function handleCreateSuccess() {
    handleInvalidateQueries();
    alert.success(t(AlertEnum.SuccessCreate));
    handleSuccess();
  }

  const { mutateAsync: postRequestFn, isPending: isCreatingReq } = useMutation({
    mutationFn: postRequest,
    onSuccess: handleCreateSuccess,
    onError(error: AxiosError<ErrorResponse>) {
      if (
        error.response?.data &&
        error.response.data.message === 'Chronoanalysis request already exists.'
      ) {
        setError('cronRevisionVersion', {
          type: 'manual',
          message: ValidationFormEnum.Duplicated,
        });
      }
    },
  });

  function handleConfirmSubmit() {
    handleCloseAlert();
    handleSubmit(handleCreate)();
  }

  function handleCreate(data: RequestsSchema) {
    postRequestFn({
      cronBusinessUnitId: data.cronBranchId,
      cronProductId: products.find((p) => p.proId === data.cronProductId)?.proId || 0,
      cronWorkstationId: data.cronWorkInstructionId,
      cronUserId: data.cronUserId,
      cronDeadLine: data.cronDeadLine,
      cronDescription: '',
    });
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
    handleExit();
  }

  const fetchProducts = async (prodCod: string) => {
    setIsLoadingProdut(true);
    const response = await GetProducts({ product: prodCod, page: 1, limit: 10 });
    setIsLoadingProdut(false);
    return response.data;
  };

  const fetchInstructions = async (codProd: string) => {
    const response = await GetInstructions({ codProd });
    return response.data;
  };

  const selectedInstruction = useWatch({
    control,
    name: 'cronWorkInstructionId',
  });

  useEffect(() => {
    const itReview = instructions.find(
      (i) => i.worInsId === getValues('cronWorkInstructionId')
    )?.worInsReviewNumber;
    if (selectedInstruction)
      setValue('cronRevisionVersion', itReview?.toString() || '', { shouldValidate: true });
    else setValue('cronRevisionVersion', '');
  }, [selectedInstruction]);

  return (
    <Modal
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{ backdrop: { timeout: 500 } }}
      open={isOpen}
      onClose={handleCloseModal}
      sx={{ opacity: !openAlertFinish && !openAlertExit ? 1 : 0 }}
    >
      <Fade in={isOpen}>
        <BoxModal>
          <Form>
            <Title>{t(ModalTitleEnum.TitleCreate)}</Title>

            <Grid2 container spacing={4} sx={{ flexGrow: 1 }}>
              <Grid2 size={4}>
                <Controller
                  name="cronBranchId"
                  control={control}
                  render={({ field, fieldState }) => (
                    <FormControl fullWidth error={!!fieldState.error}>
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
                        {resultFilials?.data?.map((filial) => (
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
                <Controller
                  name="cronProductId"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Autocomplete
                      noOptionsText={t(FeedbackEnum.NoOptions)}
                      freeSolo={inputValue == '' || isLoadingProdut ? true : false}
                      fullWidth
                      closeText={t(ButtonsEnum.Close)}
                      openText={t(ButtonsEnum.Open)}
                      options={products}
                      getOptionLabel={(option: any) =>
                        option.proCode && option.proDescription
                          ? `${option.proCode} - ${option.proDescription}`
                          : ''
                      }
                      isOptionEqualToValue={(option, value) => option.proId === value.proId}
                      onInputChange={(_, value, reason) => {
                        if (reason === 'input') {
                          setInputValue(value);
                          if (value.trim()) {
                            fetchProducts(value).then((data) => {
                              setProducts(data);
                            });
                          } else {
                            setProducts([]);
                          }
                        }
                      }}
                      onChange={async (_, value: any) => {
                        field.onChange(value?.proId || null);
                        if (value) {
                          resetField('cronWorkInstructionId');
                          let res = await fetchInstructions(value.proCode);
                          if (res.length == 0) {
                            setError('cronWorkInstructionId', {
                              type: 'manual',
                              message: FeedbackEnum.NotFound,
                            });
                          }
                          setInstructions(res);
                        } else {
                          setInputValue('');
                          setProducts([]);
                          setInstructions([]);
                          setValue('cronWorkInstructionId', 0, { shouldValidate: true });
                        }
                      }}
                      onFocus={() => {
                        setInputValue('');
                        setProducts([]);
                      }}
                      value={products.find((product) => product.proId === field.value) || null}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          id="product-input"
                          label={t(ModalFormEnum.LabelProduct)}
                          variant="outlined"
                          error={!!fieldState.error}
                          helperText={t(fieldState.error?.message as string)}
                        />
                      )}
                    />
                  )}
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
                <Controller
                  name="cronRevisionVersion"
                  control={control}
                  rules={{
                    validate: (value) => {
                      if (getValues('cronWorkInstructionId') && !value) return false;
                      return true;
                    },
                  }}
                  render={({ field, fieldState }) => (
                    <TextField
                      fullWidth
                      {...field}
                      id="itReview-input"
                      label={t(ModalFormEnum.LabelITReview)}
                      value={field.value || ''}
                      onChange={(event) => field.onChange(event.target.value)}
                      error={!!fieldState.error}
                      helperText={t(fieldState.error?.message as string)}
                      disabled
                    />
                  )}
                />
              </Grid2>
              <Grid2 size={12}>
                <Controller
                  name="cronUserId"
                  control={control}
                  render={({ field, fieldState }) => (
                    <FormControl fullWidth>
                      <InputLabel id="responsible-input" error={!!fieldState.error}>
                        {t(ModalFormEnum.LabelResponsible)}
                      </InputLabel>
                      <Select
                        {...field}
                        labelId="responsible-label"
                        id="responsible"
                        label={t(ModalFormEnum.LabelResponsible)}
                        error={!!errors.cronUserId}
                        value={field.value || ''}
                      >
                        {resultResponsibles?.data.map((responsible) => (
                          <MenuItem value={responsible.keyUseId} key={responsible.keyUseId}>
                            {responsible.keyUseName}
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
                <Controller
                  name="cronDeadLine"
                  control={control}
                  defaultValue=""
                  render={({ field, fieldState }) => (
                    <LocalizationProvider
                      dateAdapter={AdapterDayjs}
                      adapterLocale="pt-br"
                      localeText={ptBR.components.MuiLocalizationProvider.defaultProps.localeText}
                    >
                      <DatePicker
                        {...field}
                        label={t(ModalFormEnum.LabelDeadline)}
                        minDate={today}
                        value={field.value ? dayjs(field.value) : null}
                        format="DD/MM/YYYY"
                        onChange={(date) => {
                          field.onChange(date ? dayjs(date).toISOString() : null);
                        }}
                        slotProps={{
                          textField: {
                            error: !!fieldState.error,
                            helperText: t(fieldState.error?.message as string),
                          },
                        }}
                      />
                    </LocalizationProvider>
                  )}
                />
              </Grid2>
            </Grid2>
            <Divider />
            <Stack
              direction="row"
              sx={{ justifyContent: 'flex-end', alignItems: 'center', gap: '1.25rem' }}
            >
              <Button onClick={handleCloseModal} variant="outlined">
                {t(ButtonsEnum.Cancel)}
              </Button>
              <Button
                variant="contained"
                type="button"
                disabled={isSubmitting || isCreatingReq}
                onClick={handleOpenAlert}
              >
                {t(ButtonsEnum.Save)}
              </Button>
            </Stack>
          </Form>
        </BoxModal>
      </Fade>
    </Modal>
  );
}

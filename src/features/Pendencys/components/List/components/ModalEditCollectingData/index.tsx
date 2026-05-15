import { yupResolver } from '@hookform/resolvers/yup';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';

import { alert } from '@store/alert';

import { putRequest } from '@/features/Requests/services';

import { AlertEditEnum, AlertExitEnum } from '@/enums/alerts';
import { AlertEnum, ModalFormEnum, ModalTitleEnum } from '@/features/Requests/enums';
import { GetRequestsContent } from '@/features/Requests/types/requests';

import {
  Backdrop,
  Divider,
  Fade,
  FormControl,
  FormHelperText,
  Grid2,
  InputLabel,
  Modal,
  Select,
  Skeleton,
  Stack,
  TextField,
} from '@mui/material';

import { BoxModal, EditButton, Form, Title } from './styles';

import { DetailsEditIcon } from '@/assets/icons/detailsEdit';
import { Badge } from '@/components/Badge';
import { MenuItem } from '@/components/Menu/MenuItem';
import { Button } from '@/components/UI';
import { Tag } from '@/components/UI/Tag';
import { ButtonsEnum } from '@/enums/button';
import { GetFilial } from '@/features/Filials/services/get-filial';
import { GetInstruction } from '@/features/Instructions/services/get-instruction';
import { GetProduct } from '@/features/Products/services/get-product';
import { STATUS_REQUEST } from '@/features/Requests/enums/status';
import { GetResponsibles } from '@/features/Responsibles/services/get-responsibles';
import { RequestsUpdateSchema, requestsUpdateSchema } from '@/features/validations/Request';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GetCronoanalysi } from '@/features/Cronoanalysis/services/get-cronoanalysi';

type ModalEditRequestProps = {
  isOpen: boolean;
  mode: 'edit' | 'preview';
  id: number;
  handleClose: () => void;
  handleSuccess: () => void;
  handleEdit: () => void;
};

export function ModalEditRequest({
  handleClose,
  handleEdit,
  handleSuccess,
  id,
  isOpen,
  mode,
}: ModalEditRequestProps) {
  const { t } = useTranslation();
  const [openAlertFinish, setOpenAlertFinish] = useState(false);
  const [openAlertExit, setOpenAlertExit] = useState(false);

  const today = dayjs().startOf('day');

  function handleOpenAlert() {
    trigger().then((isValid) => {
      if (!isValid) return false;
      alert.confirm(
        AlertEditEnum.Title,
        AlertEditEnum.Description,
        handleConfirmSubmit,
        handleCloseAlert,
        { cancelText: 'Continuar edição' }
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
      { cancelText: 'Continuar edição' }
    );
    setOpenAlertExit(true);
  }
  function handleCloseAlertExit() {
    setOpenAlertExit(false);
  }

  const queryClient = useQueryClient();
  const { data: request, isLoading: isLoadingRequest } = useQuery({
    queryKey: ['Pendencys-Edit', id],
    queryFn: () => GetCronoanalysi({ id }),
    enabled: isOpen,
  });

  function updateRequestsOnCache(cronId: number, cronUserId: number, cronDeadLine: string) {
    const cached = queryClient.getQueriesData<GetRequestsContent>({
      queryKey: ['Pendencys-List'],
    });

    cached.forEach(([cachedKey, cacheData]) => {
      if (!cacheData) return;
      queryClient.setQueryData(cachedKey, {
        ...cacheData,
        data: cacheData.data.map((req) => {
          if (req.cronId === cronId) {
            return {
              ...req,
              cronUserId,
              cronDeadLine,
            };
          }
          return req;
        }),
      });
    });
  }

  function handleExit() {
    reset({
      cronUserId: 0,
      cronDeadLine: '',
    });
    handleClose();
  }

  function handleExitAlert() {
    handleExit();
    handleCloseAlertExit();
  }

  function handleEditSuccess(cronId: number, cronUserId: number, cronDeadLine: string) {
    alert.success(t(AlertEnum.SuccessEdit));
    reset({
      cronUserId: 0,
      cronDeadLine: '',
    });
    updateRequestsOnCache(cronId, cronUserId, cronDeadLine);
    handleSuccess();
  }

  const { mutateAsync: putRequestFn, isPending: isUpdatingReq } = useMutation({
    mutationFn: putRequest,
    onSuccess: (_, { cronId, cronUserId, cronDeadLine }) => {
      handleEditSuccess(cronId, cronUserId, cronDeadLine);
      queryClient.invalidateQueries({ queryKey: ['Pendencys-List'] });
    },
  });

  const { data: resultFilial } = useQuery({
    queryKey: ['Filial-One', request?.cronCenterId],
    queryFn: () => GetFilial({ id: request?.cronCenterId || 0 }),
    enabled: !!request,
  });

  const { data: resultProduct } = useQuery({
    queryKey: ['Product-One', request?.cronProductId],
    queryFn: () => GetProduct({ id: request?.cronProductId || 0 }),
    enabled: !!request,
  });

  const { data: resultWorkinstruction } = useQuery({
    queryKey: ['Instructions-One', request?.cronWorkstationId],
    queryFn: () => GetInstruction({ id: request?.cronWorkstationId || 0 }),
    enabled: !!request,
  });

  const { data: resultResponsibles } = useQuery({
    queryKey: ['Responsible-Edit'],
    queryFn: () => GetResponsibles({ limit: 10, page: 1, name: '' }),
  });

  function handleConfirmSubmit() {
    handleCloseAlert();
    handleSubmit(handleUpdate)();
  }

  function handleUpdate(data: RequestsUpdateSchema) {
    putRequestFn({
      cronId: id,
      cronUserId: data.cronUserId,
      cronDeadLine: data.cronDeadLine,
      cronDescription: '',
    });
  }

 function catchValidateForm() {
     const requiredFields: Array<keyof RequestsUpdateSchema> = ['cronUserId', 'cronDeadLine'];
     const values: any = getValues();
 
     return requiredFields.some((field) => {
       const value = values[field];
         if (field === 'cronDeadLine') {
       if (
         typeof value === 'string' ||
         typeof value === 'number' ||
         value instanceof Date ||
         dayjs.isDayjs(value)
       ) {
         return dayjs(value).isValid();
       }
 
       return false;
     }
 
     return Boolean(value && value.toString().length > 0);
 
     });
   }
 

  function handleCloseModal() {
    if (mode === 'edit' && catchValidateForm()) return handleOpenAlertExit();
    handleClose();
  }

  const {
    control,
    handleSubmit,
    reset,
    getValues,
    trigger,
    formState: { isSubmitting },
  } = useForm<RequestsUpdateSchema>({
    resolver: yupResolver(requestsUpdateSchema),
    defaultValues: {
      cronUserId: 0,
      cronDeadLine: '',
    },
  });

  useEffect(() => {
    if (request && resultFilial && resultProduct && resultWorkinstruction) {
      reset({
        cronUserId: request.cronUserId,
        cronDeadLine: request.cronDeadLine,
      });
    }
  }, [request, resultFilial, resultProduct, resultWorkinstruction, reset]);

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
        <BoxModal sx={{ position: 'relative' }}>
          {mode === 'preview' &&
            request &&
            resultFilial &&
            resultProduct &&
            resultWorkinstruction &&
            (request?.cronStatus === 1 || request?.cronStatus === 7) && (
              <EditButton buttonType="square" variant="contained" onClick={handleEdit}>
                <DetailsEditIcon />
              </EditButton>
            )}
          <Form>
            <Title>
              {t(mode === 'edit' ? ModalTitleEnum.TitleEdit : ModalTitleEnum.TitlePreview)}
            </Title>
            <Stack
              direction="row"
              spacing={2}
              sx={{ justifyContent: 'flex-start', alignItems: 'center' }}
            >
              {request && resultFilial && resultProduct && resultWorkinstruction ? (
                <>
                  <Tag $status={request.cronStatus} $mode="request">
                    {t(STATUS_REQUEST[request.cronStatus])}
                  </Tag>
                  <Badge
                    color="#5D5D5D"
                    text={dayjs(request?.createdAt).format('DD/MM/YYYY') || ''}
                  />
                  <Badge color="#5D5D5D" text={resultFilial?.cenName || ''} />
                </>
              ) : (
                <>
                  <Skeleton animation="pulse" width={199} height={32} />
                  <Skeleton animation="pulse" width={127} height={32} />
                  <Skeleton animation="pulse" width={127} height={32} />
                </>
              )}
            </Stack>
            <Grid2 container spacing={4} sx={{ flexGrow: 1 }}>
              <Grid2 size={4}>
                <TextField
                  fullWidth
                  id="cronBranchId-input"
                  label={t(ModalFormEnum.LabelBranch)}
                  value={
                    request && resultFilial && resultProduct && resultWorkinstruction
                      ? resultFilial?.cenName
                      : ''
                  }
                  disabled
                  slotProps={{
                    inputLabel: {
                      shrink: !(request && resultFilial && resultProduct && resultWorkinstruction)
                        ? false
                        : !!resultFilial?.cenName,
                    },
                  }}
                />
              </Grid2>
              <Grid2 size={4}>
                <TextField
                  fullWidth
                  id="cronProductId-input"
                  label={t(ModalFormEnum.LabelProduct)}
                  value={
                    request && resultFilial && resultProduct && resultWorkinstruction
                      ? resultProduct?.proCode + ' - ' + resultProduct?.proName
                      : ''
                  }
                  disabled
                />
              </Grid2>
              <Grid2 size={4}>
                <TextField
                  fullWidth
                  id="cronWorkInstructionId-input"
                  label={t(ModalFormEnum.LabelWorkInstruction)}
                  variant="outlined"
                  value={
                    request && resultFilial && resultProduct && resultWorkinstruction
                      ? resultWorkinstruction?.worInsDocNumber
                      : ''
                  }
                  disabled
                  slotProps={{
                    inputLabel: {
                      shrink: !(request && resultFilial && resultProduct && resultWorkinstruction)
                        ? false
                        : !!resultWorkinstruction?.worInsDocNumber,
                    },
                  }}
                />
              </Grid2>
              <Grid2 size={4}>
                <TextField
                  fullWidth
                  id="cronRevisionVersion-input"
                  label={t(ModalFormEnum.LabelITReview)}
                  value={
                    request && resultFilial && resultProduct && resultWorkinstruction
                      ? resultWorkinstruction?.worInsReviewNumber
                      : ''
                  }
                  disabled
                  slotProps={{
                    inputLabel: {
                      shrink: !(request && resultFilial && resultProduct && resultWorkinstruction)
                        ? false
                        : !!resultWorkinstruction?.worInsReviewNumber,
                    },
                  }}
                />
              </Grid2>
              <Grid2 size={12}>
                <Controller
                  name="cronUserId"
                  control={control}
                  render={({ field, fieldState }) => (
                    <FormControl fullWidth disabled={isLoadingRequest || mode === 'preview'}>
                      <InputLabel id="responsible-input" error={!!fieldState.error}>
                        {t(ModalFormEnum.LabelResponsible)}
                      </InputLabel>
                      <Select
                        {...field}
                        labelId="responsible-label"
                        id="responsible"
                        label={t(ModalFormEnum.LabelResponsible)}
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
                    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="pt-br">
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
                        disabled={isLoadingRequest || mode === 'preview'}
                      />
                    </LocalizationProvider>
                  )}
                />
              </Grid2>
            </Grid2>
            {mode === 'edit' && (
              <>
                <Divider />
                <Stack
                  direction="row"
                  sx={{ justifyContent: 'flex-end', alignItems: 'center', gap: '1.25rem' }}
                >
                  <Button onClick={handleOpenAlertExit} variant="outlined">
                    {t(ButtonsEnum.Cancel)}
                  </Button>
                  <Button
                    variant="contained"
                    type="button"
                    disabled={isLoadingRequest || isSubmitting || isUpdatingReq}
                    onClick={handleOpenAlert}
                  >
                    {t(ButtonsEnum.Save)}
                  </Button>
                </Stack>
              </>
            )}
          </Form>
        </BoxModal>
      </Fade>
    </Modal>
  );
}

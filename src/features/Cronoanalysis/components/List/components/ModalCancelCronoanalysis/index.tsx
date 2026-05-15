import { BoxModal, Form, Title } from '@/components/Modals/styles';
import { Button } from '@/components/UI';
// import { AlertCancelEnum, AlertExitEnum } from '@/enums/alerts';
import { ButtonsEnum } from '@/enums/button';
import { AlertEnum, ModalFormEnum, ModalTitleEnum } from '@/features/Requests/enums';
import { putCancelRequest } from '@/features/Requests/services/put-cancel-request';
import { descriptionSchema, DescriptionSchema } from '@/features/validations/Request';
import { alert } from '@/store/alert';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Backdrop,
  Divider,
  Fade,
  FormHelperText,
  Grid2,
  Modal,
  Stack,
  TextField,
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

type Props = {
  isOpen: boolean;
  id: number;
  handleClose: () => void;
  handleSuccess: () => void;
};

export function ModalCancelRequest({ isOpen, handleClose, handleSuccess, id }: Props) {
  const { t } = useTranslation();
  const [openAlertFinish, setOpenAlertFinish] = useState(false);
  const [openAlertExit, setOpenAlertExit] = useState(false);

  const queryClient = useQueryClient();
  const { control, handleSubmit, reset, getValues, trigger } = useForm<DescriptionSchema>({
    defaultValues: {
      cronDescription: '',
    },
    resolver: yupResolver(descriptionSchema),
  });

  // Alert de confirmação
  function handleOpenAlert() {
    trigger().then((isValid) => {
      if (!isValid) return false;
      alert.confirm(
        // AlertCancelEnum.Title,
        // AlertCancelEnum.Description,
        t('common.alerts.exit.titleCancel'),
        t('common.alerts.exit.description'),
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
      // AlertExitEnum.Title,
      // AlertExitEnum.Description,
      t('common.alerts.exit.title'),
      t('common.alerts.exit.description'),
      handleExitAlert,
      handleCloseAlertExit,
      { cancelText: ButtonsEnum.Continue }
    );
    setOpenAlertExit(true);
  }
  function handleCloseAlertExit() {
    setOpenAlertExit(false);
  }

  function handleConfirmSubmit() {
    handleCloseAlert();
    handleSubmit(handleUpdate)();
  }

  function handleUpdate(data: DescriptionSchema) {
    putCancelRequestFn({
      cronId: id,
      cronDescription: data.cronDescription.replace(/\s+/g, ' ').trim(),
    });
  }

  function handleInvalidateQueries() {
    queryClient.invalidateQueries({ queryKey: ['Cronoanalysis-List'] });
  }

  function handleCancelSuccess() {
    handleInvalidateQueries();
    alert.success(t(AlertEnum.SuccessCancel));
    reset({ cronDescription: '' });
    handleSuccess();
  }

  function handleExit() {
    reset({
      cronDescription: '',
    });
    handleClose();
  }

  function handleExitAlert() {
    handleExit();
    handleCloseAlertExit();
  }

  function catchValidateForm() {
    const requiredFields: Array<keyof DescriptionSchema> = ['cronDescription'];
    const values = getValues();

    return requiredFields.some((field) => {
      const value = values[field];
      if (value && value.toString().length > 0) return true;
    });
  }

  function handleCloseModal() {
    if (catchValidateForm()) return handleOpenAlertExit();
    handleExit();
  }

  const { mutateAsync: putCancelRequestFn, isPending: isCancelReq } = useMutation({
    mutationFn: putCancelRequest,
    onSuccess: handleCancelSuccess,
  });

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
          <Form>
            <Title>{t(ModalTitleEnum.TitleCancellation)}</Title>
            <div>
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
                    label={t(ModalFormEnum.LabelJustificationCancelRequest)}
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

              <Divider />
            </div>
            <Stack
              direction="row"
              sx={{ justifyContent: 'flex-end', alignItems: 'center', gap: '1.25rem' }}
            >
              <Button onClick={handleCloseModal} variant="outlined">
                {t(ButtonsEnum.Cancel)}
              </Button>
              <Button
                disabled={isCancelReq}
                variant="contained"
                type="button"
                onClick={handleOpenAlert}
              >
                {t(ButtonsEnum.Send)}
              </Button>
            </Stack>
          </Form>
        </BoxModal>
      </Fade>
    </Modal>
  );
}

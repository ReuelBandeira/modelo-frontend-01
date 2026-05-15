import { AxiosError } from 'axios';

import { FloatingArea } from '@/components/FloatingArea';
import { Button } from '@/components/UI';
import { ButtonsEnum } from '@/enums';
import { AlertEnum } from '@/features/DataCollection/enums/alerts';
import { cardButtonsCollectEnum } from '@/features/DataCollection/enums/buttons';
import { PutDataCollection } from '@/features/DataCollection/services/put-data-collection';
import { putSummaryValidation } from '@/features/DataCollection/services/put-summary-validation';
import { MessageResponse } from '@/features/DataCollection/types/dataCollections';
import { WorkInstruction } from '@/features/Requests/types/workinstructions';
import { DataCollectionSchema } from '@/features/validations/DataCollection';
import { alert } from '@/store/alert';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { FormProvider, useForm, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { CollectionSummary } from '../../CollectionSummary';
// import { CalcDisposalMedia } from '@/utils/CalcDisposalMedia';
// import BigNumber from 'bignumber.js';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Divider, Tooltip } from '@mui/material';
import { useRangeStore } from '@/store/range';

interface ControlButtonsProps {
  id: number;
}

export const modalSchema = yup.object({
  cronLob: yup.number().nullable().notRequired(),
});
export type ModalSchema = yup.InferType<typeof modalSchema>;

export function ControlButtons({ id }: ControlButtonsProps) {
  const [, setOpenAlertFinish] = useState(false);
  const [, setAllFieldsFilled] = useState(false);
  const [openSummaryModal, setOpenSummaryModal] = useState(false);
  const posts = useRangeStore((state) => state.posts);

  const { t } = useTranslation();

  const methods = useForm({
    resolver: yupResolver(modalSchema),
  });

  const queryClient = useQueryClient();
  const { trigger, reset, getValues, watch, formState } = useFormContext<DataCollectionSchema>();
  const navigate = useSafeNavigate();

  function handleOpenModal() {
    setOpenSummaryModal(true);
  }
  function handleCloseModal() {
    methods.setValue('cronLob', null);
    setOpenSummaryModal(false);
  }

  const { mutateAsync: putDataCollectionDraftFn } = useMutation({
    mutationFn: PutDataCollection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['Cronoanalysis-List'] });
      queryClient.invalidateQueries({ queryKey: ['Pendencys-List'] });
      toast.success(t(AlertEnum.SuccessEdit));
    },
  });

  const { mutateAsync: putDataCollectionSaveFn } = useMutation({
    mutationFn: PutDataCollection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['Cronoanalysis-List'] });
      queryClient.invalidateQueries({ queryKey: ['Pendencys-List'] });
      handleOpenModal();
    },
  });

  const { mutateAsync: putSummaryValidationFn } = useMutation({
    mutationFn: putSummaryValidation,
    onSuccess() {
      console.log('Enviado para validação');
      toast.success(t('collect.modal.summaryModal.toast.success'));
      navigate(-1);
    },
    onError(error: AxiosError<MessageResponse>) {
      if (
        error.response?.data &&
        error.response.data.message === 'Data collection summary not exists.'
      ) {
        console.log('Erro ao enviar para aprovação: ', error);
      }
    },
  });

  function handleOpenAlert() {
    alert.confirm(
      t('common.alerts.edit.title'),
      t('common.alerts.edit.description'),
      handleConfirmSubmit,
      handleCloseAlert,
      { cancelText: ButtonsEnum.Continue }
    );
    setOpenAlertFinish(true);
  }
  function handleCloseAlert() {
    setOpenAlertFinish(false);
  }

  function handleConfirmSubmit() {
    handleCloseAlert();
    handleSaveDraft();
    navigate(-1);
  }

  function handleOpenAlertExit() {
    alert.confirm(
      t('common.alerts.exit.title'),
      t('common.alerts.exit.description'),
      handleClose,
      handleCloseAlert, // TODO: Acredita-se que esta função seja inutil
      {
        cancelText: ButtonsEnum.Continue,
        onThirdOption: handleConfirmSubmit,
        thirdOptionText: 'Salvar em rascunho',
      }
    );
  }

  function handleSummary() {
    trigger().then((isValid) => {
      if (!isValid) {
        console.log('formulário inválido');
        console.log(formState.errors);
        return false;
      }
      handleSaveDraft(true);
    });
  }

  function handleClose() {
    reset();
    navigate(-1);
  }

  function handleSaveDraft(isSaveSummary?: boolean) {
    const transformedWorkstations: WorkInstruction[] = getValues('WorkInstructions').map(
      (workstation) => ({
        workId: workstation.workId || 0,
        workAcronym: workstation.workAcronym || '',
        workName: workstation.workName || '',
        workOperatorRegistration:
          workstation.workOperatorRegistration.replace(/\s+/g, ' ').trim() || '',
        workOperatorName: workstation.workOperatorName.replace(/\s+/g, ' ').trim() || '',
        workDescription: workstation.workDescription || '',
        workMaximum: workstation.workMaximum || '0',
        workMinimum: workstation.workMinimum || '0',
        workDesvPad: workstation.workDesvPad || '0',
        workAverage: workstation.workAverage || '0',
        workAmplitude: workstation.workAmplitude || '0',

        workAverageTime: workstation.workAverageTime || '0',
        workEfficiency: workstation.workEfficiency || '0',
        workEs: workstation.workEs || '0',
        workFrequency: workstation.workFrequency || '0',
        workFrequencyProduct: workstation.workFrequencyProduct || '0',
        workHc: workstation.workHc || '0',
        workNormalizedTime: workstation.workNormalizedTime || '0',
        workStandardTime: workstation.workStandardTime || '0',
        workUph: workstation.workUph || '0',
        workYield: Number(workstation.workYield) || 0,
        workYs: workstation.workYs || '0',

        samples: workstation.samples.map((sample) => ({
          id: '',
          samId: sample.samId || 0,
          samValue: sample.samValue || 0,
        })),
      })
    );

    if (isSaveSummary)
      putDataCollectionSaveFn({
        id,
        CronStudyConducted: getValues('CronStudyConducted') || '',
        CronTurnId: getValues('CronTurnId') || '1',
        CronStudyReview: getValues('CronStudyReview') || '',
        WorkInstructions: transformedWorkstations,
      });
    else
      putDataCollectionDraftFn({
        id,
        CronStudyConducted: getValues('CronStudyConducted') || '',
        CronTurnId: getValues('CronTurnId') || '1',
        CronStudyReview: getValues('CronStudyReview') || '',
        WorkInstructions: transformedWorkstations,
      });
  }

  function checkAllFieldsFilled() {
    const values = getValues();
    const isFilled = (value: any, key?: string): boolean => {
      if (key === 'CronStudyReview') return true;
      if (value === undefined || value === null || value === '') return false;
      if (typeof value === 'object' && !Array.isArray(value)) {
        return Object.entries(value).every(([nestedKey, val]) => {
          if (nestedKey === 'workDescription' && val !== null) return true;
          return isFilled(val, nestedKey);
        });
      }
      if (Array.isArray(value)) return value.every((item) => isFilled(item));
      return true;
    };
    return Object.entries(values).every(([key, val]) => isFilled(val, key));
  }

  const formValues = watch();
  useEffect(() => {
    setAllFieldsFilled(checkAllFieldsFilled);
  }, [formValues]);

  function handleOpenAlertValidation() {
    methods.trigger().then((isValid) => {
      if (!isValid) {
        return false;
      }
      handleCloseModal();
      alert.confirm(
        t('common.alerts.validation.title'),
        t('common.alerts.validation.description'),
        () => handleSentValidation(),
        () => handleOpenModal()
      );
    });
  }

  function handleOpenAlertAmplitude() {
    alert.confirm(
      t('collect.modal.summaryModal.amplitudeAlert.title'),
      t('collect.modal.summaryModal.amplitudeAlert.description'),
      () => handleSummary(),
      () => null
    );
  }

  async function handleSentValidation() {
    await putSummaryValidationFn({
      id: getValues('CronId'),
    });
  }

  return (
    <>
      <FloatingArea>
        <Button
          sx={{ width: '160px', textTransform: 'none', margin: 'auto 0' }}
          onClick={handleOpenAlertExit}
          variant="outlined"
        >
          {t(cardButtonsCollectEnum.Cancel)}
        </Button>
        <Divider orientation="vertical" variant="middle" flexItem />
        <Button
          sx={{ width: '160px', textTransform: 'none', margin: 'auto 0' }}
          variant="contained"
          type="button"
          onClick={handleOpenAlert}
        >
          {t(cardButtonsCollectEnum.Save)}
        </Button>
        <Tooltip
          arrow
          placement="bottom"
          title={!formState.isValid ? t(cardButtonsCollectEnum.Tooltip) : ''}
        >
          <span style={{ marginTop: '.5rem' }}>
            <Button
              sx={{
                width: '200px',
                textTransform: 'none !important',
              }}
              variant="contained"
              type="button"
              onClick={posts.length > 0 ? handleOpenAlertAmplitude : handleSummary}
              disabled={!formState.isValid}
            >
              {t(cardButtonsCollectEnum.ViewSummaryAndSend)}
            </Button>
          </span>
        </Tooltip>
      </FloatingArea>
      <FormProvider {...methods}>
        <>
          {openSummaryModal && (
            <CollectionSummary
              cronId={getValues('CronId')}
              isOpen={openSummaryModal}
              onClose={() => handleCloseModal()}
              onSubmit={() => handleOpenAlertValidation()}
            />
          )}
        </>
      </FormProvider>
    </>
  );
}

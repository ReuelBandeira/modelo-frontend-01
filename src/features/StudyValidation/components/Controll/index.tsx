import { FloatingArea } from '@/components/FloatingArea';
import { Button } from '@/components/UI';
import { putValidateStudy } from '@/features/StudyValidation/services/put-validate-study';
import { descriptionSchema, DescriptionSchema } from '@/features/validations/Descriptions';
import { alert } from '@/store/alert';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ButtonsEnum } from '../../enums/headers';
import { ModalDescriptFail } from '../ModalDescriptFail';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { Divider } from '@mui/material';
import { useAuthStore } from '@/store/auth';
import { ActionsEnum } from '@/features/Cronoanalysis/enums/tables';
import { MenuTimeIcon } from '@/assets/icons/menu-time';

type ControllProps = {
  id: number;
  lob: number;
  status: number;
  cronUserId: number;
  amplitude: any;
  cronUserName?: string;
  onIsStudy: (isValue: boolean) => void;
};

export function StudyValidationControll({
  id,
  lob,
  onIsStudy,
  status,
  cronUserId,
  amplitude,
  cronUserName,
}: ControllProps) {
  const { t } = useTranslation();
  const { state } = useLocation();
  const navigate = useSafeNavigate();
  const { hasRole } = useAuthStore();
  
  const [openDescFailModal, setOpenDescFailModal] = useState(false);
  const [openDescApprovModal, setOpenDescApprovModal] = useState(false);
  const [isCollectingDataView, setIsCollectingDataView] = useState(false);

  const methods = useForm<DescriptionSchema>({
    defaultValues: {
      description: '',
      cronAwareAmplitude: false,
      cronAwareLob: false,
      cronUserId: 0,
      cronDeadLine: '',
    },
    resolver: yupResolver(descriptionSchema),
  });

  function handleOpenFailModal() {
    setOpenDescFailModal(true);
  }
  function handleCloseFailModal() {
    setOpenDescFailModal(false);
  }
  function handleOpenApprovModal() {
    setOpenDescApprovModal(true);
  }
  function handleCloseApprovModal() {
    setOpenDescApprovModal(false);
  }

  function handleRedirectAvNav(cronId: number) {
    navigate(`/avnav/analysis?cronId=${cronId}`, { state: { cronId: cronId } });
  }

  function handleRedirectRecollection(cronId: number) {
    navigate(`/cronoanalysis/recollection/create?cronId=${cronId}`, { state: { cronId: cronId } });
  }

  const mode = state?.mode || 'edit';
  const isViewMode = mode === 'view' || status === 3 || status === 4;

  function handleIsStudy(value: boolean) {
    setIsCollectingDataView(!value);
    onIsStudy(value);
  }

  function handleApproFail(status: 3 | 4) {
    const statusTitle = status === 3 ? 'Aprovado' : 'Reprovado';
    const bodyAlert = {
      Aprovado: {
        title: t('study.alerts.approve.title'),
        desc: t('study.alerts.approve.description'),
      },
      Reprovado: {
        title: t('study.alerts.disapprove.title'),
        desc: t('study.alerts.disapprove.description'),
      },
    };

    if (status === 3) {
      const smallerAmplitude = amplitude.some((value: any) => value > 3);
      if (lob > 0.84 && !smallerAmplitude)
        handleOpenAlert(bodyAlert[statusTitle].title, bodyAlert[statusTitle].desc, status);
      else handleOpenApprovModal();
    } else handleOpenFailModal();
  }

  function handleOpenAlert(title: string, desc: string, status: 3 | 4) {
    if (status === 4) handleCloseFailModal();
    alert.confirm(
      title,
      desc,
      () => handleValidate(status),
      () => (status === 3 ? null : handleOpenFailModal())
    );
  }

  async function handleValidate(status: 3 | 4) {
    try {
      const cronDeadLine = methods.getValues('cronDeadLine');

      const requestBody: any = {
        cronId: id,
        cronUserId:
          methods.getValues('cronUserId') !== 0 ? methods.getValues('cronUserId') : cronUserId,
        status: status,
        cronStudyDescription: methods.getValues('description').replace(/\s+/g, ' ').trim(),
        cronAwareAmplitude: methods.getValues('cronAwareAmplitude') ?? false,
        cronAwareLob: methods.getValues('cronAwareLob') ?? false,
      };

      if (cronDeadLine && cronDeadLine !== '') {
        requestBody.cronDeadLine = cronDeadLine;
      }

      const response = await putValidateStudy(requestBody);

      if (response.status === 200) {
        toast.success(status === 3 ? t('study.toasts.approve') : t('study.toasts.disapprove'));
      } else if (response.status === 404) {
        toast.warning('Cronoanálise já existente!');
      }

      navigate(-1);
    } catch (error) {
      toast.error('Ocorreu um erro ao validar estudo!');
    }
  }

  const greaterAmplitude = amplitude.some((value: any) => value > 3);

  const minorLob = lob < 0.85;

  return (
    <FormProvider {...methods}>
      <FloatingArea>
        {isCollectingDataView ? (
          <>
            <Button
              buttonType="simple"
              variant="outlined"
              onClick={() => handleIsStudy(true)}
              sx={{ margin: 'auto 0' }}
            >
              {t(ButtonsEnum.Closed)}
            </Button>
            {status === 3 && hasRole('chronoanalysis:approve') && (
              <>
                <Divider orientation="vertical" variant="middle" flexItem />
                <Button
                  buttonType="simple"
                  variant="contained"
                  onClick={() => handleRedirectAvNav(id)}
                  sx={{ margin: 'auto 0' }}
                >
                  {t(ActionsEnum.AvNav)}
                </Button>
                <Button
                  startIcon={<MenuTimeIcon />}
                  buttonType="simple"
                  variant="contained"
                  onClick={() => handleRedirectRecollection(id)}
                  sx={{ margin: 'auto 0' }}
                >
                 {t('temp.button.new')}
                </Button>
              </>
            )}
          </>
        ) : isViewMode ? (
          <>
            <Button
              buttonType="simple"
              variant="outlined"
              onClick={() => navigate(-1)}
              sx={{ margin: 'auto 0' }}
            >
              {t(ButtonsEnum.Closed)}
            </Button>
            <Divider orientation="vertical" variant="middle" flexItem />
            <Button
              buttonType="simple"
              variant="contained"
              onClick={() => handleIsStudy(false)}
              sx={{ margin: 'auto 0' }}
            >
              {t(ButtonsEnum.ViewCollectionData)}
            </Button>
            {status === 3 && hasRole('chronoanalysis:approve') && (
              <>
                <Button
                  buttonType="simple"
                  variant="contained"
                  onClick={() => handleRedirectAvNav(id)}
                  sx={{ margin: 'auto 0' }}
                >
                  {t(ActionsEnum.AvNav)}
                </Button>

                <Button
                  startIcon={<MenuTimeIcon />}
                  buttonType="simple"
                  variant="contained"
                  onClick={() => handleRedirectRecollection(id)}
                  sx={{ margin: 'auto 0' }}
                >
                 {t('temp.button.new')}
                </Button>
              </>
              
            )}
          </>
        ) : (
          <>
            <Button
              buttonType="simple"
              variant="outlined"
              onClick={() => navigate(-1)}
              sx={{ margin: 'auto 0' }}
            >
              {t(ButtonsEnum.Cancel)}
            </Button>
            {hasRole('chronoanalysis:approve') && (
              <>
                <Divider orientation="vertical" />
                <Button
                  variantColor="success"
                  buttonType="simple"
                  variant="contained"
                  onClick={() => handleApproFail(3)}
                >
                  {t(ButtonsEnum.Approve)}
                </Button>
                <Button
                  variantColor="error"
                  buttonType="simple"
                  variant="contained"
                  onClick={() => handleApproFail(4)}
                >
                  {t(ButtonsEnum.Disapprove)}
                </Button>
              </>
            )}
            <Button buttonType="simple" variant="contained" onClick={() => handleIsStudy(false)}>
              {t(ButtonsEnum.ViewCollectionData)}
            </Button>
          </>
        )}
      </FloatingArea>
      <ModalDescriptFail
        title={t('study.modal.disapproveTitle')}
        isOpen={openDescFailModal}
        isReprov={openDescFailModal}
        cronUserId={cronUserId}
        cronUserName={cronUserName}
        handleClose={handleCloseFailModal}
        handleSend={() =>
          handleOpenAlert(
            t('study.alerts.disapprove.title'),
            t('study.alerts.disapprove.description'),
            4
          )
        }
      />
      <ModalDescriptFail
        title={t('study.modal.approveTitle')}
        isOpen={openDescApprovModal}
        greaterAmplitude={greaterAmplitude}
        minorLob={minorLob}
        isReprov={false}
        handleClose={handleCloseApprovModal}
        handleSend={() =>
          handleOpenAlert(t('study.alerts.approve.title'), t('study.alerts.approve.description'), 3)
        }
      />
    </FormProvider>
  );
}

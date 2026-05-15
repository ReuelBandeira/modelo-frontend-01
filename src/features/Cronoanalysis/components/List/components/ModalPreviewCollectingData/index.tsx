import { HeaderCommon } from '@/components/HeaderCommon';
import { Modal } from '@/components/UI';
import { Table, TableProps } from '@/components/UI/Table';
import { GetCronoanalysi } from '@/features/Cronoanalysis/services/get-cronoanalysi';
import { ModalFormEnum } from '@/features/Requests/enums';
import { DetailsEditIcon } from '@/assets/icons/detailsEdit';
import { useUserStore } from '@/store/user';
import {
  FormHelperText,
  Grid2,
  Skeleton,
  Stack,
  SxProps,
  TextField,
  useTheme,
} from '@mui/material';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { EditButton, Title } from './styles';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';

type Props = {
  isOpen: boolean;
  id: number;
  handleClose: () => void;
};

export function ModalPreviewCollectingData({ isOpen, id, handleClose }: Props) {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const navigate = useSafeNavigate();

  const { userStore } = useUserStore();

  const queryClient = useQueryClient();
  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ['Cronoanalysis-One', id] });
  }, []);

  const { data: cron, isLoading: isLoadingCron } = useQuery({
    queryKey: ['Cronoanalysis-One', id],
    queryFn: () => GetCronoanalysi({ id }),
    refetchOnWindowFocus: false,
  });

  const handleCloseModal = () => {
    queryClient.invalidateQueries({ queryKey: ['Cronoanalysis-One', id] });
    handleClose();
  };

  const headersCron = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: t('requests.modals.form.labelBranch'),
        props: { align: 'left', sx: { width: '7.875rem', maxWidth: '7.875rem' } },
      },
      {
        children: t('requests.modals.form.labelProduct'),
        props: { sx: { width: '13.5rem', maxWidth: '13.5rem' } },
      },
      {
        children: t('requests.modals.form.labelWorkInstruction'),
        props: { align: 'right', sx: { width: '13.1875rem', maxWidth: '13.1875rem' } },
      },
      {
        children: t('requests.modals.form.labelITReview'),
        props: { align: 'right', sx: { width: '9.3125rem', maxWidth: '9.3125rem' } },
      },
      {
        children: t('requests.modals.form.labelResponsible'),
        props: { align: 'right', sx: { width: '9.375rem', maxWidth: '9.3125rem' } },
      },
      {
        children: t('requests.modals.form.labelDeadline'),
        props: { align: 'center', sx: { width: 'auto', maxWidth: 'auto' } },
      },
    ];
    return list;
  }, [i18n.language]);

  const sxDefault: SxProps = {
    borderWidth: 0,
    backgroundColor: theme.palette.table?.lightLine,
    fontSize: '.875rem !important',
    color: theme.palette.table?.fontActive,
    height: '2.625rem',
    borderRightColor: 'transparent !important',
  };
  const tableCron = useMemo(() => {
    const list: TableProps['data'] = [
      [
        {
          // children: resultFilial?.cenName,
          children: cron?.center.cenName,
          props: {
            align: 'left',
            sx: { ...sxDefault },
          },
        },
        {
          children: cron?.product.proCode + ' - ' + cron?.product.proName,
          // children: resultProduct?.proCode + ' - ' + resultProduct?.proName,
          props: { align: 'left', sx: { ...sxDefault } },
        },
        {
          children: cron?.worInsDocNumber,
          props: { align: 'right', sx: { ...sxDefault } },
        },
        {
          children: cron?.cronRevisionVersion.toString().padStart(2, '0'),
          props: { align: 'right', sx: { ...sxDefault } },
        },
        {
          children: cron?.user.keyUseName,
          props: { align: 'center', sx: { ...sxDefault } },
        },
        {
          children: dayjs(cron?.cronDeadLine).format(
            i18n.language == 'pt-BR' ? 'DD/MM/YYYY' : 'MM/DD/YYYY'
          ),
          props: { align: 'right', sx: { ...sxDefault } },
        },
      ],
    ];
    return list;
  }, [cron, t, i18n.language]);
  const tableSkeleton = useMemo(() => {
    const list: TableProps['data'] = [
      [
        {
          children: <Skeleton animation="wave" />,
          props: {
            align: 'left',
            sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' },
          },
        },
        {
          children: <Skeleton animation="wave" />,
          props: { align: 'left', sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' } },
        },
        {
          children: <Skeleton animation="wave" />,
          props: { align: 'right', sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' } },
        },
        {
          children: <Skeleton animation="wave" />,
          props: { align: 'right', sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' } },
        },
        {
          children: <Skeleton animation="wave" />,
          props: { align: 'center', sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' } },
        },
        {
          children: <Skeleton animation="wave" />,
          props: { align: 'right', sx: { ...sxDefault } },
        },
      ],
    ];
    return list;
  }, []);

  function handleRedirectDataCollection(cronId: number) {
    navigate('/cronoanalysis/data-collection', { state: { codRequest: cronId } });
  }

  return (
    <Modal
      maxWidth="63.5rem"
      isOpen={isOpen}
      mode="onlyPreview"
      onClose={handleCloseModal}
      title={cron?.cronStatus === 5 ? 'Visualizar solicitação' : 'Visualizar dados da coleta'}
      hasFooter={{ cancel: 'Fechar' }}
    >
      {cron && cron.cronStatus !== 5 && cron.cronUserId === userStore?.keyUseId && (
        <EditButton
          buttonType="square"
          variant="contained"
          onClick={() => handleRedirectDataCollection(cron.cronId)}
        >
          <DetailsEditIcon />
        </EditButton>
      )}
      {cron && <HeaderCommon data={cron} />}
      <Stack spacing={3} direction="column" marginTop="1.5rem" marginBottom="1.5rem">
        <Title>{t('study.data.title')}</Title>
        <Table
          headers={headersCron}
          data={!isLoadingCron ? tableCron : tableSkeleton}
          isLoading={isLoadingCron}
        />
      </Stack>
      {cron && (
        <TextField
          fullWidth
          id="cronDescription-input"
          value={cron?.cronDescription}
          label={t(ModalFormEnum.LabelDescriptionRequest)}
          multiline
          rows={3}
          variant="outlined"
          inputProps={{
            maxLength: 250,
          }}
          disabled
          helperText={
            <>
              <FormHelperText>
                <Grid2 container spacing={4} sx={{ flexGrow: -1 }}>
                  <Grid2 size={12} sx={{ textAlign: 'right' }}>
                    {`${cron.cronDescription.length}/${250}`}
                  </Grid2>
                </Grid2>
              </FormHelperText>
            </>
          }
        />
      )}
      {cron?.cronStatus === 5 && (
        <TextField
          fullWidth
          id="description-input"
          value={cron.cronStudyDescription}
          label={t(ModalFormEnum.LabelJustificationCancelRequest)}
          multiline
          rows={3}
          variant="outlined"
          inputProps={{
            maxLength: 250,
          }}
          disabled
          helperText={
            <>
              <FormHelperText>
                <Grid2 container spacing={4} sx={{ flexGrow: -1 }}>
                  <Grid2 size={12} sx={{ textAlign: 'right' }}>
                    {`${cron.cronStudyDescription.length}/${250}`}
                  </Grid2>
                </Grid2>
              </FormHelperText>
            </>
          }
        />
      )}
    </Modal>
  );
}

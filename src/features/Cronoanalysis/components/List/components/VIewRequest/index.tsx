import { DocIcon } from '@/assets/icons/doc';
import { EditIcon } from '@/assets/icons/edit';
import { FloatingArea } from '@/components/FloatingArea';
import { SecondaryProduct } from '@/components/Table/SecondaryProduct';
import { Button } from '@/components/UI';
import { Card } from '@/components/UI/Card';
import { Table, TableProps } from '@/components/UI/Table';
import { WorkflowStatusAccordion } from '@/components/WorkFlow/WorkflowStatusAccordion';
import { ButtonsEnum } from '@/enums';
import { TablesEnum } from '@/features/Cronoanalysis/enums/tables';
import { GetCronoanalysi } from '@/features/Cronoanalysis/services/get-cronoanalysi';
import { ModalFormEnum } from '@/features/Requests/enums';
import { TableStudyEnum } from '@/features/StudyValidation/enums/headers';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { getActionsHistoric } from '@/services/Workflow/HistoricService';
import { useAuthStore } from '@/store/auth';
import { useUserStore } from '@/store/user';
import {
  Box,
  Divider,
  FormHelperText,
  Grid2,
  SxProps,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import { Theme } from '@mui/system';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useOutletContext, useParams } from 'react-router-dom';
import { EditRequestHeader } from './Header';
import { Container } from './styles';
import { getActionsWorkFlow } from '@/services/Workflow/WorkflowService';
import { AutoScrollButton } from '@/components/UI/AutoScrollButton';
import { GetWorkCollect } from '@/services/Recollect/get-recollect-workcollect';

type ContextType = {
  scrollRef: React.RefObject<HTMLElement>;
};

export const ViewRequest = () => {
  const { state } = useLocation();
  const { cronId: paramCronId } = useParams<{ cronId: string }>();
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const navigate = useSafeNavigate();
  const { userStore } = useUserStore();
  const { hasRole } = useAuthStore();
  const [history, setHistory] = useState<any[]>([]);
  const [workflow, setWorkflow] = useState<any[]>([]);
  const { scrollRef } = useOutletContext<ContextType>();
  const [workCollect, setWorkCollect] = useState<any>();

  // cronId pode vir do state ou da URL
  const splitUrl = paramCronId?.split('=')[1];
  const cronIdParam = state?.cronId ?? (splitUrl ? Number(splitUrl) : null);

  const { data: cron, isLoading } = useQuery({
    queryKey: ['Cronoanalysis-One', cronIdParam],
    queryFn: () => GetCronoanalysi({ id: cronIdParam }),
  });

  const sxDefault: SxProps<Theme> = { paddingBlock: '0.625rem !important' };
  const headersCron = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: `${t(TableStudyEnum.ProductCode)}`,
        props: { align: 'left', sx: { width: '18.875rem', maxWidth: '18.875rem', ...sxDefault } },
      },
      {
        children: `${t(TableStudyEnum.WorkInstruction)}`,
        props: { align: 'right', sx: { width: '12.5rem', maxWidth: '12.5rem', ...sxDefault } },
      },
      {
        children: `${t(TablesEnum.ITReview)}`,
        props: {
          align: 'right',
          sx: { width: '15.6875rem', maxWidth: '15.6875rem', ...sxDefault },
        },
      },
      {
        children: `${t(TableStudyEnum.Owner)}`,
        props: { align: 'left', sx: { width: '25.344rem', maxWidth: '25.344rem', ...sxDefault } },
      },
      {
        children: `${t(TableStudyEnum.Responsible)}`,
        props: { align: 'left', sx: { width: '25.344rem', maxWidth: '25.344rem', ...sxDefault } },
      },
      {
        children: `${t(TableStudyEnum.Deadline)}`,
        props: { align: 'right', sx: { width: '10.25rem', maxWidth: '10.25rem', ...sxDefault } },
      },
    ];
    return list;
  }, [i18n.language]);

  const tableData = useMemo(() => {
    const sxDefault: SxProps<Theme> = {
      borderWidth: 0,
      // backgroundColor: theme.palette.initial?.bgScreem,
      fontSize: '.875rem !important',
      color: theme.palette.table?.fontActive,
      height: '2.625rem',
    };

    const list: TableProps['data'][number] = [
      {
        children: (
          <Tooltip title={cron?.product.proCode + ' - ' + cron?.product.proName} arrow>
            <Typography
              noWrap
              sx={{
                display: 'block',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: '10rem',
                fontSize: '0.875rem !important',
              }}
            >
              {cron?.product.proCode + ' - ' + cron?.product.proName}
            </Typography>
          </Tooltip>
        ),
        props: { align: 'left', sx: { ...sxDefault } },
      },
      {
        children: cron?.worInsDocNumber,
        props: { align: 'right', sx: { ...sxDefault } },
      },
      {
        children: cron?.worInsReviewNumber,
        props: { align: 'right', sx: { ...sxDefault } },
      },
      {
        children: cron?.owner.keyUseName,
        props: { align: 'left', sx: { ...sxDefault } },
      },
      {
        children: cron?.user.keyUseName,
        props: { align: 'left', sx: { ...sxDefault } },
      },
      {
        children: dayjs(cron?.cronDeadLine).format(
          i18n.language == 'pt-BR' ? 'DD/MM/YYYY' : 'MM/DD/YYYY'
        ),
        props: { align: 'right', sx: { ...sxDefault } },
      },
    ];
    return [list];
  }, [cron, theme.palette.mode, i18n.language]);

  const getHistoricStatus = async () => {
    const moduleId = 1;
    const workflowid = 1;
    try {
      if (!cron?.cronId) {
        console.error('cronId is undefined');
        return;
      }
      const response = await getActionsHistoric(moduleId, workflowid, cron?.cronId);
      setHistory(response || []);
    } catch (error) {
      console.error('Erro ao buscar histórico do workflow:', error);
      setHistory([]);
    }
  };

  const getWorkflowStatus = async () => {
    const moduleId = 1;
    const workflowid = 1;
    try {
      if (!cron?.cronId) {
        console.error('cronId is undefined');
        return;
      }
      const response = await getActionsWorkFlow(moduleId, workflowid, cron?.cronId);
      setWorkflow((response || []).reverse());
    } catch (error) {
      console.error('Erro ao buscar histórico do workflow:', error);
      setWorkflow([]);
    }
  };

  useEffect(() => {
    getHistoricStatus();
    getWorkflowStatus();
    fetchWorkCollect();
  }, [cron?.cronId]);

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
        <Card title={t('collect.cards.dataRequest.title')}>
          <Box
            sx={{
              boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12) !important',
              marginBottom: '2rem',
            }}
          >
            <Table headers={headersCron} data={tableData} isLoading={isLoading} />
          </Box>
          <SecondaryProduct idWorkInstruction={cron.cronWorkstationId} />
          <Box
            sx={{
              marginTop: '2rem',
            }}
          >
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
          </Box>
          {cron?.cronStatus === 5 && (
            <Box
              sx={{
                marginTop: '.5rem',
              }}
            >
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
            </Box>
          )}
        </Card>
        {workCollect?.length > 0 && cron?.cronIdOrigin !== null && (
          <Box sx={{ marginTop: '1rem' }}>
            <Card title={t('recollection.requestData.workplace')}>
              <Box
                sx={{
                  boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12)',
                }}
              >
                <Table
                  headers={headersWorkstation}
                  data={tableWorkstationData}
                  isLoading={!workCollect}
                />
              </Box>
            </Card>
          </Box>
        )}
        <WorkflowStatusAccordion
          steps={workflow}
          historic={history}
          customStyle={{ marginBottom: '1rem' }}
        />
        <FloatingArea>
          <Button
            buttonType="simple"
            variant="outlined"
            onClick={() => navigate('/cronoanalysis/list')}
            sx={{ margin: 'auto 0' }}
          >
            {t(ButtonsEnum.Back)}
          </Button>
          {(cron.user.keyUseId === userStore?.keyUseId ||
            cron.owner.keyUseId === userStore?.keyUseId) &&
            cron.cronStatus !== 5 && (
              <>
                {(hasRole('chronoanalysis:update') || hasRole('chronoanalysis:collection')) && (
                  <Divider orientation="vertical" />
                )}
                {cron.owner.keyUseId === userStore?.keyUseId &&
                  hasRole('chronoanalysis:update') && (
                    <Button
                      buttonType="simple"
                      variant="contained"
                      startIcon={<EditIcon bgColor={theme.palette.common.white} />}
                      onClick={() =>
                        navigate(
                          `/cronoanalysis/edit/cronid=${cron.cronId}`,
                          {
                            state: {
                              cronId: cron.cronId,
                            },
                          }
                        )
                      }
                      sx={{ margin: 'auto 0' }}
                    >
                      {t('common.table.tables.buttonAction.editRequest')}
                    </Button>
                  )}
                {cron.user.keyUseId === userStore?.keyUseId &&
                  hasRole('chronoanalysis:collection') && (
                    <Button
                      buttonType="simple"
                      variant="contained"
                      startIcon={<DocIcon bgColor={theme.palette.common.white} />}
                      onClick={() =>
                        navigate(`/cronoanalysis/data-collection/cronid=${cron.cronId}`, {
                          state: { codRequest: cron.cronId },
                        })
                      }
                      sx={{ margin: 'auto 0' }}
                    >
                      {t('common.table.tables.buttonAction.editCollection')}
                    </Button>
                  )}
              </>
            )}
        </FloatingArea>
        <AutoScrollButton scrollRef={scrollRef} />
      </Container>
    )
  );
};

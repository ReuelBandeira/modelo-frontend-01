import { Box, Typography, useTheme } from '@mui/material';
import blueArrow from '@/assets/icons/blue_arrow.svg';
import grayArrow from '@/assets/icons/gray_arrow.svg';
import { useTranslation } from 'react-i18next';
import { IWorkflowStep } from '@/interfaces/workflow/IWorkflowStep';
import { StatusDot, StyledStageBox, StyledStatusBox } from './styles';
import { ModalHistoric } from './ModalHIstoric';
import { useState } from 'react';
import { Button } from '../UI';
import { TimerIcon } from '@/assets/icons/timer';
import { Card } from '../UI/Card';
import { CSSProperties } from 'styled-components';
import { useQuery } from '@tanstack/react-query';
import { GetAVNAVHistoric } from '@/services/Workflow/get-historic-avnav';

interface WorkflowStatusAccordionProps {
  historic: IWorkflowStep[];
  steps: IWorkflowStep[];
  accordionPreview?: boolean;
  customStyle?: CSSProperties;
  cronId?: number;
}

export const WorkflowStatusAccordion = ({
  historic,
  steps,
  accordionPreview,
  customStyle,
  cronId,
}: WorkflowStatusAccordionProps) => {
  const theme = useTheme();
  const icon = blueArrow;
  const iconGray = grayArrow;
  const { t, i18n } = useTranslation();

  const [openModal, setOpenModal] = useState(false);

  const { data: dataAVNAVHistoric }: any = useQuery({
    queryKey: ['historic', cronId],
    queryFn: () => GetAVNAVHistoric(Number(cronId)),
    enabled: !!cronId,
  });

  const statusColorMap: Record<number, { bg: string; dot: string }> = {
    1: { bg: '#F4F4F4', dot: '#5D5D5D' },
    2: { bg: '#F4F4F4', dot: '#5000BE' },
    3: { bg: '#F4F4F4', dot: '#0BC549' },
    9: { bg: '#F4F4F4', dot: '#E51E2A' },
    10: { bg: '#F4F4F4', dot: '#0050DC' },
    11: { bg: '#F4F4F4', dot: '#FDB014' },
    12: { bg: '#F4F4F4', dot: '#FDB014' },
    13: { bg: '#F4F4F4', dot: '#B0B0B0' },
    14: { bg: '#F4F4F4', dot: theme.palette.tags.obsolete },
  };

  const actionNameMap: Record<string, string> = {
    1: t('workflow.actions.request'),
    2: t('workflow.actions.dataCollect'),
    3: t('workflow.actions.validate'), //Para estudo aprovado
    4: t('workflow.actions.validate'), //Para estudo reprovado
    10: t('workflow.actions.dataCollect'), //Para cancelar
    11: t('workflow.actions.dataCollect'), //Para coleta em atraso
    12: t('workflow.actions.validate'), //Para Validação em atraso
    21: t('workflow.actions.validate'), //Para aguardando validação
  };

  const stageNameMap: Record<string, string> = {
    1: t('workflow.status.dataCollect'),
    2: t('workflow.status.inCollect'),
    3: t('workflow.status.approved'),
    9: t('workflow.status.failed'),
    10: t('workflow.status.awaitingValidate'),
    11: t('workflow.status.overdueCollect'),
    12: t('workflow.status.overdueValidate'),
    13: t('workflow.status.cancel'),
    14: t('workflow.status.obsolete'),
  };

  const formatDate = (isoString: string) => {
    try {
      const dt = new Date(isoString);
      return i18n.language === 'pt-BR'
        ? dt.toLocaleDateString('pt-BR')
        : dt.toLocaleDateString('en-US');
    } catch {
      return isoString;
    }
  };

  type RenderItem = {
    type: 'stage' | 'status';
    step: IWorkflowStep;
  };

  const renderQueue: RenderItem[] = [];

  steps.forEach((step) => {
    renderQueue.push({ type: 'stage', step });
    renderQueue.push({ type: 'status', step });
  });

  const lastStatusItem = [...renderQueue].reverse().find((item) => item.type === 'status');

  const shouldShowLastStep =
    lastStatusItem && [3, 9, 10, 13, 14].includes(lastStatusItem.step.stageStatus.stage.stageId);

  return (
    <div
      style={{
        ...customStyle,
        marginTop: '16px',
      }}
    >
      <Card accordion={accordionPreview === true ? false : true} title={t('workflow.title')}>
        <Box
          display="flex"
          alignItems="center"
          gap={'46px'}
          sx={{
            overflowX: 'auto',
            paddingBottom: '1.5rem',
          }}
        >
          {renderQueue.map((item, idx) => {
            const { step, type } = item;

            if (type === 'stage') {
              const stageName = actionNameMap[step.action.actionId];
              const userName = step.actionsWorkflowUserId;
              const createdAt = step.actionsWorkflowCreatedAt;

              return (
                <StyledStageBox key={`stage-${step.actionsWorkflowId}-${idx}`}>
                  <Box>
                    <Typography
                      fontSize={14}
                      fontWeight={700}
                      color={theme.palette.card?.font}
                      sx={{
                        wordBreak: 'break-word',
                        lineHeight: 1.2,
                        whiteSpace: 'normal',
                      }}
                    >
                      {stageName}
                    </Typography>
                  </Box>
                  <Box sx={{ color: 'blue' }}>
                    <img src={icon} alt="seta-azul" />
                  </Box>
                  <Typography
                    fontSize={12}
                    color={theme.palette.card?.font}
                    sx={{ lineHeight: 1.3 }}
                  >
                    {userName}
                    <br />
                    {formatDate(createdAt)}
                  </Typography>
                </StyledStageBox>
              );
            } else {
              const statusName = stageNameMap[step.stageStatus.stage.stageId];
              const { dot } = statusColorMap[step.stageStatus.stage.stageId] || {
                dot: '#757575',
              };
              const avnavStep = [...steps]
                .reverse()
                .find((step) => step.actionsWorkflowDescription?.avnavCount != null);

              const avnavCount = avnavStep?.actionsWorkflowDescription?.avnavCount ?? 0;

              return (
                <StyledStatusBox key={`status-${step.actionsWorkflowId}-${idx}`}>
                  {step.stageStatus.stage.isReproved && step.stageStatus.stage.stageId === 2 ? (
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <StatusDot dotColor={dot} />
                        <Typography
                          fontWeight={700}
                          fontSize={14}
                          color={theme.palette.card?.font}
                          sx={{ lineHeight: 1.3 }}
                        >
                          {statusName && statusName.replace(/ /g, '\n')}
                        </Typography>
                      </Box>
                      <Typography
                        fontWeight={400}
                        fontSize=".75rem"
                        color={theme.palette.error[900]}
                      >
                        {t('workflow.tag')}
                      </Typography>
                    </Box>
                  ) : (
                    <>
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          <StatusDot dotColor={dot} />
                          <Typography
                            fontWeight={700}
                            fontSize={14}
                            color={theme.palette.card?.font}
                            sx={{ lineHeight: 1.3 }}
                          >
                            {statusName && statusName.replace(/ /g, '\n')}
                          </Typography>
                        </Box>
                        {[3, 14].includes(step.stageStatus.stage.stageId) && avnavCount > 0 && (
                          <Typography
                            fontSize={12}
                            color={theme.palette.card?.font}
                            sx={{ marginTop: '4px', textAlign: 'center' }}
                          >
                            {t('workflow.status.AVNAVPerformed')} <br /> {t('workflow.status.at')} {avnavCount} {t('workflow.status.station')}
                          </Typography>
                        )}
                      </Box>
                    </>
                  )}
                </StyledStatusBox>
              );
            }
          })}
          {renderQueue.length === 2 && (
            <>
              <StyledStageBox key={`stage-${996}`}>
                <Box>
                  <Typography
                    fontSize={14}
                    fontWeight={700}
                    color={theme.palette.card?.font}
                    sx={{
                      wordBreak: 'break-word',
                      lineHeight: 1.2,
                      whiteSpace: 'normal',
                      opacity: 0.5,
                    }}
                  >
                    {t('workflow.actions.dataCollect')}
                  </Typography>
                </Box>
                <Box sx={{ opacity: 0.5 }}>
                  <img src={iconGray} alt="seta-cinza" />
                </Box>
                <Typography
                  fontSize={12}
                  color={theme.palette.card?.font}
                  sx={{ lineHeight: 1.3, opacity: 0.5 }}
                >
                  {t('workflow.subtitles.user')}
                  <br />
                  {t('workflow.subtitles.date')}
                </Typography>
              </StyledStageBox>

              <StyledStatusBox key={`status-${997}`}>
                <StatusDot sx={{ opacity: 0.5 }} dotColor={theme.palette.card?.font || '#5D5D5D'} />
                <Typography
                  fontWeight={700}
                  fontSize={14}
                  color={theme.palette.card?.font}
                  sx={{ lineHeight: 1.3, opacity: 0.5 }}
                >
                  {t('workflow.status.inCollect')}
                </Typography>
              </StyledStatusBox>
            </>
          )}
          {!shouldShowLastStep && (
            <>
              <StyledStageBox key={`stage-${996}`}>
                <Box>
                  <Typography
                    fontSize={14}
                    fontWeight={700}
                    color={theme.palette.card?.font}
                    sx={{
                      wordBreak: 'break-word',
                      lineHeight: 1.2,
                      whiteSpace: 'normal',
                      opacity: 0.5,
                    }}
                  >
                    {t('workflow.actions.validate')}
                  </Typography>
                </Box>
                <Box sx={{ opacity: 0.5 }}>
                  <img src={iconGray} alt="seta-cinza" />
                </Box>
                <Typography
                  fontSize={12}
                  color={theme.palette.card?.font}
                  sx={{ lineHeight: 1.3, opacity: 0.5 }}
                >
                  {t('workflow.subtitles.user')}
                  <br />
                  {t('workflow.subtitles.date')}
                </Typography>
              </StyledStageBox>

              <StyledStatusBox key={`status-${997}`}>
                <StatusDot sx={{ opacity: 0.5 }} dotColor={theme.palette.card?.font || '#5D5D5D'} />
                <Typography
                  fontWeight={700}
                  fontSize={14}
                  color={theme.palette.card?.font}
                  sx={{ lineHeight: 1.3, opacity: 0.5 }}
                >
                  {t('workflow.status.result')}
                </Typography>
              </StyledStatusBox>
            </>
          )}
        </Box>
        <Button
          startIcon={<TimerIcon />}
          buttonType="simple"
          variant="contained"
          onClick={() => setOpenModal(true)}
        >
          {t('workflow.button')}
        </Button>
      </Card>

      <ModalHistoric
        handleClose={() => setOpenModal(false)}
        steps={historic}
        isOpen={openModal}
        dataAVNAVHistoric={dataAVNAVHistoric}
      />
    </div>
  );
};

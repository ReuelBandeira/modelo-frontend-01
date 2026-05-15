import { Table } from '@components/Table';
import { Box, Chip, Stack, Tooltip, useTheme } from '@mui/material';
import { IconButton } from '@/components/Menu/MenuContainer';
import { Eye, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  BoldDescription,
  EmptyStateContainer,
  EmptyStateDescription,
} from '@/features/WorkInstructions/Form/components/InstructionsList/EmptyList/style';
import { NoItemsIcon } from '@/assets/icons/noItems';
import { Container } from '@/features/WorkInstructions/Form/components/InstructionsList/style';
import { useMemo, useState } from 'react';
import { CreateActionModal, Responsible } from '../createActionModal';
import { IUsersSummaryResponse } from '@/interfaces/AvNav/IAnalysis';
import { useMutation } from '@tanstack/react-query';
import { saveActionStudyChronoanaly } from '@/services/AvNav/post-avnav-actions';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';

export type ChronoClassification = 1 | 2 | 3;

export type ChronoOperation = {
  id?: string | number;
  order?: number;
  typeOperation?: string;
  classification?: 1 | 2 | 3 | string;
  workArea?: string;
  startTimeFormatted?: string;
  endTimeFormatted?: string;
  totalTimeFormatted?: string;
  description?: string;
  actionStudy?: boolean;
};

type Props = {
  items: ChronoOperation[];
  onView?: (item: ChronoOperation) => void;
  onCreateAction?: (payload: {
    operation: ChronoOperation;
    data: { description: string; responsibleId: string; dueDate?: string };
  }) => void;
  responsibles: IUsersSummaryResponse[];
  onReloadOperations?: () => void;
};

const workAreaMap: Record<string, string> = {
  '1': 'A',
  '2': 'AA',
  '3': 'B',
  '4': 'C',
  '5': 'D',
};

const SCROLL_AFTER = 15;
const ESTIMATED_ROW_HEIGHT = 56;
const MAX_BODY_HEIGHT = SCROLL_AFTER * ESTIMATED_ROW_HEIGHT;

function ClassificationChip({
  classification,
}: {
  classification?: ChronoOperation['classification'];
}) {
  const theme = useTheme();
  const valueNum = Number(classification);
  let label = '';
  let sx: any = { minWidth: '100%', justifyContent: 'center' };

  switch (valueNum) {
    case 1:
      label = 'AV';
      sx = {
        ...sx,
        backgroundColor: theme.palette.table?.classificationChipAV,
        color: '#fffde7',
        fontWeight: 'bold',
        borderRadius: '8px',
        px: 2,
      };
      break;
    case 2:
      label = 'NAV';
      sx = {
        ...sx,
        backgroundColor: theme.palette.table?.classificationChipNAV,
        color: '#000',
        fontWeight: 'bold',
        borderRadius: '8px',
        px: 2,
      };
      break;
    case 3:
      label = 'DESPERDÍCIO';
      sx = {
        ...sx,
        backgroundColor: theme.palette.table?.classificationChipWaste,
        color: '#000',
        fontWeight: 'bold',
        borderRadius: '8px',
        px: 2,
      };
      break;
    default:
      label = String(classification ?? '');
  }

  return <Chip label={label} sx={sx} size="small" />;
}

export function ChronoOperationsList({
  items,
  onView,
  onCreateAction,
  responsibles = [],
  onReloadOperations,
}: Props) {
  const theme = useTheme();
  const { t } = useTranslation();

  const divider = theme.palette.table?.dividerTable ?? theme.palette.divider;

  const [openModal, setOpenModal] = useState(false);
  const [selectedOp, setSelectedOp] = useState<ChronoOperation | null>(null);

  const { mutateAsync: postActionStudy } = useMutation({
    mutationFn: saveActionStudyChronoanaly,
  });

  const modalResponsibles: Responsible[] = useMemo(
    () =>
      (responsibles ?? []).map((u) => ({
        keyUseId: u.keyUseId,
        keyUseName: u.keyUseName,
      })),
    [responsibles]
  );

  const openCreateAction = (op: ChronoOperation) => {
    setSelectedOp(op);
    setOpenModal(true);
  };

  const handleSubmitAction = async (payload: {
    operation: ChronoOperation;
    data: { description: string; responsibleId: string; dueDate?: string };
  }) => {
    const { operation, data } = payload;

    const studyItemId = Number(operation?.id);
    const responsibleId = Number(data.responsibleId);
    const deadLine = String(data.dueDate ? dayjs(data.dueDate).toISOString() : undefined);

    if (!studyItemId || Number.isNaN(studyItemId)) {
      console.error('ID da operação inválido para criar ação.');
      return;
    }
    if (!responsibleId || Number.isNaN(responsibleId)) {
      console.error('Responsável inválido para criar ação.');
      return;
    }

    try {
      await postActionStudy({
        studyItemId,
        description: data.description?.trim(),
        responsibleId,
        deadLine,
      });

      onCreateAction?.(payload);
      onReloadOperations?.();
      toast.success(t('avnav.toast.sucess'));
    } catch (err) {
      console.error('Erro ao criar ação:', err);
    }
  };

  const enableScroll = (items?.length ?? 0) > SCROLL_AFTER;

  function formatHHMMSSMillisecondsToSSCC(time: string): string {
    if (!time) return '00,00';

    const normalized = time.replace(',', '.');
    const [hh = '0', mm = '0', ss = '0'] = normalized.split(':');
    const hours = Number(hh) || 0;
    const minutes = Number(mm) || 0;
    const secondsFloat = Number(ss) || 0;

    const totalCentiseconds = Math.round(
      (hours * 3600 + minutes * 60 + secondsFloat + Number.EPSILON) * 100
    );
    const totalSeconds = Math.floor(totalCentiseconds / 100);
    const centiseconds = totalCentiseconds % 100;

    const pad = (num: number, size = 2) => String(num).padStart(size, '0');

    return `${pad(totalSeconds)},${pad(centiseconds)}`;
  }

  
  return (
    <Container>
      <Box
        sx={{
          maxHeight: enableScroll ? MAX_BODY_HEIGHT : 'none',
          overflowY: enableScroll ? 'auto' : 'visible',
          overflowX: 'hidden',
          scrollbarGutter: enableScroll ? 'stable' : undefined, 
          overscrollBehavior: 'contain',
        }}
        aria-label="Operations scroll region"
        role="region"
      >
        <Table.Content>
          <Table.Head>
            <Table.Row>
              <Table.Cell align="center" sx={{ width: 100, maxWidth: 100 }}>
                {t('avnav.classification.operations.table.order')}
              </Table.Cell>
              <Table.Cell align="left" sx={{ width: 500, maxWidth: 500 }}>
                {t('avnav.classification.operations.table.typeOperation')}
              </Table.Cell>
              <Table.Cell align="left" sx={{ width: 199, maxWidth: 199 }}>
                {t('avnav.classification.operations.table.classification')}
              </Table.Cell>
              <Table.Cell align="center" sx={{ width: 199, maxWidth: 199 }}>
                {t('avnav.classification.operations.table.workZone')}
              </Table.Cell>
              <Table.Cell align="center" sx={{ width: 199, maxWidth: 199 }}>
                {t('avnav.classification.operations.table.startTime')}
              </Table.Cell>
              <Table.Cell align="center" sx={{ width: 199, maxWidth: 199 }}>
                {t('avnav.classification.operations.table.endTime')}
              </Table.Cell>
              <Table.Cell align="center" sx={{ width: 199, maxWidth: 199 }}>
                {t('avnav.classification.operations.table.totalTime')}
              </Table.Cell>
              <Table.Cell align="left" sx={{ width: 500, maxWidth: 500 }}>
                {t('avnav.classification.operations.table.description')}
              </Table.Cell>
              <Table.Cell align="center" sx={{ width: 199, maxWidth: 199 }}>
                {t('avnav.classification.operations.table.actions.name')}
              </Table.Cell>
            </Table.Row>
          </Table.Head>

          <Table.Body>
            {items?.length ? (
              items.map((it, idx) => {
                const order = it?.order ?? idx + 1;
                const orderLabel = String(order).padStart(2, '0');
                const hasStudy = it?.actionStudy === null ? false : true;
                return (
                  <Table.Row key={String(it?.id ?? idx)}>
                    <Table.Cell
                      align="left"
                      sx={{
                        width: '10px !important',
                        height: '4rem !important',
                        borderRight: `0.0625rem solid ${divider} !important`,
                        borderBottom: `0.0625rem solid ${divider} !important`,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {orderLabel}
                    </Table.Cell>
                    <Table.Cell
                      align="left"
                      sx={{
                        width: '10px !important',
                        height: '4rem !important',
                        borderRight: `0.0625rem solid ${divider} !important`,
                        borderBottom: `0.0625rem solid ${divider} !important`,
                        fontWeight: 500,
                      }}
                    >
                      {it.typeOperation}
                    </Table.Cell>
                    <Table.Cell
                      align="center"
                      sx={{
                        width: '10px !important',
                        maxWidth: '10px !important',
                        height: '4rem !important',
                        borderRight: `0.0625rem solid ${divider} !important`,
                        borderBottom: `0.0625rem solid ${divider} !important`,
                      }}
                    >
                      <ClassificationChip classification={it.classification} />
                    </Table.Cell>
                    <Table.Cell
                      align="left"
                      sx={{
                        width: '10px !important',
                        maxWidth: '10px !important',
                        height: '4rem !important',
                        borderRight: `0.0625rem solid ${divider} !important`,
                        borderBottom: `0.0625rem solid ${divider} !important`,
                      }}
                    >
                      {it.workArea ? workAreaMap[String(it.workArea)] || it.workArea : ''}
                    </Table.Cell>
                    <Table.Cell
                      align="left"
                      sx={{
                        width: '10px !important',
                        height: '4rem !important',
                        borderRight: `0.0625rem solid ${divider} !important`,
                        borderBottom: `0.0625rem solid ${divider} !important`,
                      }}
                    >
                      {formatHHMMSSMillisecondsToSSCC(it.startTimeFormatted as string) || ''}
                    </Table.Cell>
                    <Table.Cell
                      align="left"
                      sx={{
                        width: '10px !important',
                        height: '4rem !important',
                        borderRight: `0.0625rem solid ${divider} !important`,
                        borderBottom: `0.0625rem solid ${divider} !important`,
                      }}
                    >
                      {formatHHMMSSMillisecondsToSSCC(it.endTimeFormatted as string) || ''}
                    </Table.Cell>
                    <Table.Cell
                      align="left"
                      sx={{
                        width: '10px !important',
                        height: '4rem !important',
                        borderRight: `0.0625rem solid ${divider} !important`,
                        borderBottom: `0.0625rem solid ${divider} !important`,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {formatHHMMSSMillisecondsToSSCC(it.totalTimeFormatted as string) || ''}
                    </Table.Cell>
                    <Table.Cell
                      align="left"
                      sx={{
                        width: '10px !important',
                        height: '4rem !important',
                        borderRight: `0.0625rem solid ${divider} !important`,
                        borderBottom: `0.0625rem solid ${divider} !important`,
                        color: 'text.secondary',
                      }}
                    >
                      {it.description || '—'}
                    </Table.Cell>
                    <Table.Cell
                      align="center"
                      sx={{
                        width: '10px !important',
                        height: '4rem !important',
                        borderRight: `0.0625rem solid ${divider} !important`,
                        borderBottom: `0.0625rem solid ${divider} !important`,
                      }}
                    >
                      <Stack
                        sx={{
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          width: '100%',
                        }}
                      >
                        {hasStudy ? (
                          <Tooltip title={t('avnav.analysis.tableactions.tooltip.view')}>
                            <IconButton
                              onClick={() => onView?.(it)}
                              sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                              aria-label="ver operação"
                            >
                              <Eye />
                            </IconButton>
                          </Tooltip>
                        ) : (
                          <Tooltip title={t('avnav.analysis.tableactions.tooltip.add')}>
                            <IconButton
                              onClick={() => openCreateAction(it)}
                              sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                              aria-label="adicionar ação"
                            >
                              <Plus />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Stack>
                    </Table.Cell>
                  </Table.Row>
                );
              })
            ) : (
              <Table.Row>
                <Table.Cell colSpan={12} align="center" sx={{ padding: '2rem', color: '#888' }}>
                  <EmptyStateContainer>
                    <NoItemsIcon />
                    <EmptyStateDescription>
                      <div>
                        <BoldDescription>{t('avnav.analysis.empty.operationlist')}</BoldDescription>
                      </div>
                      {t('avnav.analysis.empty.classify')}
                    </EmptyStateDescription>
                  </EmptyStateContainer>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table.Content>
      </Box>

      {/* Modal Criar ação */}
      <CreateActionModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        operation={selectedOp}
        responsibles={modalResponsibles}
        onSubmit={handleSubmitAction}
      />
    </Container>
  );
}

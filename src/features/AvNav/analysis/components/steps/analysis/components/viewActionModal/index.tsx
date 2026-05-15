import {
  Box,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  TextField,
  Typography,
  Paper,
  useTheme,
  Tooltip,
  MenuItem,
} from '@mui/material';
import { Actions, Dialog } from '@/components/UI/Modal/styles';
import { Button } from '@/components/UI';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import { ChronoOperation } from '../operationsTable';
import { Pencil, Trash2 } from 'lucide-react';
import { GetResponsible } from '@/features/Responsibles/services/get-responsible';
import { useQuery } from '@tanstack/react-query';
import { alert } from '@/store/alert';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ptBR } from '@mui/x-date-pickers/locales';
import { useEffect, useState } from 'react';

export type ActionViewData = {
  id: number; 
  studyItemId: number;
  description?: string | null;
  responsibleId?: number | null;
  responsibleName?: string | null;
  deadLine?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
};

export type ResponsibleItem = { keyUseId: number | string; keyUseName: string };

type Props = {
  open: boolean;
  onClose: () => void;
  operation: ChronoOperation | null;
  action: ActionViewData | null;
  responsibles?: ResponsibleItem[];
  onSave?: (
    payload: {
      id: number | string;
      studyItemId: number | string;
      description?: string | null;
      responsibleId?: number | null;
      deadLine?: string | null;
    },
    op: ChronoOperation | null
  ) => Promise<void> | void; 
  onDelete?: (action: ActionViewData, op: ChronoOperation | null) => Promise<void> | void;
  loadingDelete?: boolean;
  loadingSave?: boolean;
};

const workAreaMap: Record<string, string> = {
  '1': 'A',
  '2': 'AA',
  '3': 'B',
  '4': 'C',
  '5': 'D',
};

export function ViewActionModal({
  open,
  onClose,
  operation,
  action,
  responsibles = [],
  onSave,
  onDelete,
  loadingDelete = false,
  loadingSave = false,
}: Props) {
  const { t } = useTranslation();
  const theme = useTheme();

  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState<{
    description: string;
    responsibleId: number | null;
    deadLineISO: string | null;
  }>({ description: '', responsibleId: null, deadLineISO: null });

  useEffect(() => {
    if (!action) return;
    setForm({
      description: action.description ?? '',
      responsibleId: action.responsibleId ?? null,
      deadLineISO: action.deadLine ?? null,
    });
    setEditMode(false); 
  }, [action, open]);

  const orderLabel = operation?.order != null ? String(operation.order).padStart(2, '0') : '';

  const { data: resultResponsible } = useQuery({
    queryKey: ['Responsible-One', action?.responsibleId ?? null],
    queryFn: () => GetResponsible({ id: action?.responsibleId || 0 }),
    enabled: !!action?.responsibleId,
  });

  const zoneLabel =
    operation?.workArea != null
      ? (workAreaMap[String(operation.workArea)] ?? String(operation.workArea))
      : '—';

  const classificationLabel =
    typeof operation?.classification === 'number'
      ? operation?.classification === 1
        ? 'AV'
        : operation?.classification === 2
          ? 'NAV'
          : 'DESPERDÍCIO'
      : (operation?.classification ?? '—');

  const handleDelete = async () => {
    if (!action || !onDelete) return;
    alert.confirm(
      t('avnav.actions.view.deleteTitle', { defaultValue: `${t('avnav.analysis.modal.alert.desirecancel')}`}),
      t('avnav.actions.view.deleteSubtitle', {
        defaultValue: `${t('avnav.analysis.modal.alert.excludeall')}`,
      }),
      async () => {
        await onDelete(action, operation);
      },
      () => {},
      { cancelText: t('common.no', { defaultValue: `${t('avnav.analysis.modal.alert.no')}` }) }
    );
  };

  const handleStartEdit = () => setEditMode(true);

  const handleCancelEdit = () => {
    if (!action) return;
    setForm({
      description: action.description ?? '',
      responsibleId: action.responsibleId ?? null,
      deadLineISO: action.deadLine ?? null,
    });
    setEditMode(false);
  };

  const handleSave = async () => {
    if (!action || !onSave) return;
    await onSave(
      {
        id: action.id,
        studyItemId: action.studyItemId,
        description: form.description?.trim() ?? null,
        responsibleId: form.responsibleId ?? null,
        deadLine: form.deadLineISO,
      },
      operation
    );
  };

  const canEdit = !!action;
  const canDelete = !!(onDelete && action);
  console.log('resultResponsible', resultResponsible);


  function formatHHMMSSMillisecondsToSSCC(time: string): string {
  if (!time) return '00,00';

  const normalized = time.replace(',', '.');
  const parts = normalized.split(':');

  const secondsFloat = parseFloat(parts[parts.length - 1]);

  if (isNaN(secondsFloat)) return '00.00';

  const seconds = Math.floor(secondsFloat);
  const centiseconds = Math.floor((secondsFloat - seconds) * 100);

  const pad = (num: number, size = 2) => String(num).padStart(size, '0');

  return `${pad(seconds)},${pad(centiseconds)}`;
}
 

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>
        <Typography variant="h3" fontWeight={700} sx={{color: theme.palette.card.font}}>
          {t('avnav.actions.view.title', { defaultValue: `${t('avnav.analysis.tableactions.tooltip.view')}` })}
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ pb: 3 }}>
        <Paper
          variant="outlined"
          sx={{
            mb: 2,
            p: 2,
            bgcolor: (th) => (th.palette.mode === 'dark' ? '#121212' : '#f4f4f4'),
            color: (th) => (th.palette.mode === 'dark' ? '#f4f4f4' : '#5D5D5D'),
            borderRadius: 2,
          }}
        >
          <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>
            {t('avnav.actions.view.selectedOperation', { defaultValue: `${t('avnav.analysis.modal.operation')}` })}
          </Typography>

          <Box mt={1.2} sx={{ opacity: 0.95 }}>
            <Typography variant="body2">
              <b>{t('avnav.actions.view.type', { defaultValue: `${t('avnav.analysis.modal.typeoperation')}` })}</b>{' '}
              {orderLabel} {operation?.typeOperation ?? '—'}
            </Typography>

            <Typography variant="body2" mt={0.5}>
              <b>{t('avnav.actions.view.times', { defaultValue: `${t('avnav.analysis.modal.times')}` })}</b>{' '}
              {`${t('avnav.analysis.modal.initialtime')} ${formatHHMMSSMillisecondsToSSCC(operation?.startTimeFormatted as string) ?? '—'} • ${t('avnav.analysis.modal.finaltime')} ${
                formatHHMMSSMillisecondsToSSCC(operation?.endTimeFormatted as string) ?? '—'
              } • ${t('avnav.analysis.modal.totaltime')} ${formatHHMMSSMillisecondsToSSCC(operation?.totalTimeFormatted as string) ?? '—'}`}
            </Typography>

            <Typography variant="body2" mt={0.5}>
              <b>{t('avnav.actions.view.classification', { defaultValue: `${t('avnav.analysis.modal.classification')}` })}</b>{' '}
              {classificationLabel}
            </Typography>

            <Typography variant="body2" mt={0.5}>
              <b>{t('avnav.actions.view.zone', { defaultValue: `${t('avnav.analysis.modal.zone')}` })}</b>{' '}
              {zoneLabel}
            </Typography>
          </Box>
        </Paper>

        <Stack spacing={2}>
          {/* Descrição */}
          <TextField
            fullWidth
            multiline
            minRows={3}
            label={t('avnav.actions.form.description', { defaultValue: `${t('avnav.analysis.modal.form.descriptionaction')}` })}
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            disabled={!editMode}
          />
          
          {/* Responsável + Data */}
          <Stack direction="row" spacing={2}>
            {/* Responsável */}
            {editMode ? (
              <TextField
                fullWidth
                select
                label={t('avnav.actions.form.responsible', { defaultValue:  `${t('avnav.analysis.modal.form.owner')}` })}
                value={form.responsibleId ?? ''}
                onChange={(e) => {
                  const val = e.target.value;
                  setForm((f) => ({
                    ...f,
                    responsibleId: val === '' ? null : Number(val),
                  }));
                }}
              >
                <MenuItem key="" value="">
                  {t('common.none', { defaultValue: 'Nenhum' })}
                </MenuItem>
                {responsibles.map((r) => (
                  <MenuItem key={r.keyUseId} value={Number(r.keyUseId)}>
                    {r.keyUseName}
                  </MenuItem>
                ))}
              </TextField>
            ) : (
              <TextField
                fullWidth
                label={t('avnav.actions.form.responsible', { defaultValue:  `${t('avnav.analysis.modal.form.owner')}` })}
                value={resultResponsible?.keyUseName ?? '—'} 
                disabled
              />
            )}

            {/* Data limite */}
            <LocalizationProvider
              dateAdapter={AdapterDayjs}
              adapterLocale="pt-br"
              localeText={ptBR.components.MuiLocalizationProvider.defaultProps.localeText}
            >
              <DatePicker
                label={t('avnav.actions.form.deadline', { defaultValue: `${t('avnav.analysis.modal.form.datelimite')}` })}
                value={form.deadLineISO ? dayjs(form.deadLineISO) : null}
                format="DD/MM/YYYY"
                onChange={(d) =>
                  setForm((f) => ({
                    ...f,
                    deadLineISO: d && d.isValid() ? d.toISOString() : null,
                  }))
                }
                slotProps={{
                  textField: {
                    fullWidth: true,
                    disabled: !editMode,
                  },
                }}
              />
            </LocalizationProvider>
          </Stack>

          <Divider sx={{ my: 1 }} />

          {/* Ações */}
          <Actions>
            {!editMode ? (
              <>
                <Button variant="outlined" onClick={onClose}>
                  {t('common.close', { defaultValue: `${t('avnav.analysis.modal.alert.close')}` })}
                </Button>

                <Tooltip
                  title={
                    canDelete
                      ? ''
                      : t('avnav.actions.view.noDeleteHandler', {
                          defaultValue: 'Sem handler de exclusão configurado',
                        })
                  }
                >
                  <span>
                    <Button
                      variant="contained"
                      onClick={handleDelete}
                      startIcon={<Trash2 size={18} />}
                      loading={loadingDelete as any}
                      disabled={loadingDelete || !canDelete}
                    >
                      {t('avnav.actions.view.delete', { defaultValue: `${t('avnav.analysis.modal.viewmodal.delete')}` })}
                    </Button>
                  </span>
                </Tooltip>

                <Button
                  variant="contained"
                  onClick={handleStartEdit}
                  startIcon={<Pencil size={18} />}
                  disabled={!canEdit}
                >
                  {t('avnav.actions.view.edit', { defaultValue: `${t('avnav.analysis.modal.viewmodal.edit')}` })}
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outlined"
                  onClick={handleCancelEdit}
                  disabled={loadingSave}
                >
                  {t('common.cancel', { defaultValue: `${t('avnav.analysis.modal.button.cancel')}` })}
                </Button>

                <Tooltip
                  title={
                    canDelete
                      ? ''
                      : t('avnav.actions.view.noDeleteHandler', {
                          defaultValue: 'Sem handler de exclusão configurado',
                        })
                  }
                >
                  <span>
                    <Button
                      variant="contained"
                      onClick={handleDelete}
                      startIcon={<Trash2 size={18} />}
                      loading={loadingDelete as any}
                      disabled={loadingDelete || !canDelete}
                    >
                      {t('avnav.actions.view.delete', { defaultValue: `${t('avnav.analysis.modal.viewmodal.delete')}` })}
                    </Button>
                  </span>
                </Tooltip>

                <Button
                  variant="contained"
                  onClick={handleSave}
                  loading={loadingSave as any}
                  disabled={loadingSave}
                >
                  {t('common.save', { defaultValue: `${t('avnav.classification.operations.table.actions.tooltips.save')}` })}
                </Button>
              </>
            )}
          </Actions>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

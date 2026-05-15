import * as React from 'react';
import {
  Box,
  DialogContent,
  DialogTitle,
  Divider,
  MenuItem,
  Stack,
  TextField,
  Typography,
  // Paper,
  Grid2,
  useTheme,
  Paper,
  // useTheme,
  // FormHelperText,
} from '@mui/material';
// import { Plus } from 'lucide-react';
import { Actions, Dialog } from '@/components/UI/Modal/styles';
import { Button } from '@/components/UI';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { Controller, useFormContext } from 'react-hook-form';
import { ptBR } from '@mui/x-date-pickers/locales';
import { useTranslation } from 'react-i18next';
import { ChronoOperation } from '@/features/AvNav/analysis/components/steps/analysis/components/operationsTable';
import { Tag } from '@/components/UI/Tag';
import { AvNavStatusRegistersEnum } from '@/enums/status';
import { FileUpload } from '@/features/AvNav/pendencys/perform/FileUpload';
import { Trash2 } from 'lucide-react';
import { alert } from '@/store/alert';
import { deleteActionAttached } from '@/services/AvNav/del-avnav-attached';
import { toast } from 'react-toastify';

type CreateActionForm = {
  description: string;
  responsibleId: string;
  operationsId: string;
  dueDate?: string;
  justification?: string;
  attached?: any;
};

enum ClassificationTypesEnum {
  AV = 1,
  NAV = 2,
  WASTE = 3,
}

enum ZoneTypesEnum {
  A = 1,
  AA = 2,
  B = 3,
  C = 4,
  D = 5,
}

const ZONE_LABELS: Record<ZoneTypesEnum, string> = {
  [ZoneTypesEnum.A]: 'A',
  [ZoneTypesEnum.AA]: 'AA',
  [ZoneTypesEnum.B]: 'B',
  [ZoneTypesEnum.C]: 'C',
  [ZoneTypesEnum.D]: 'D',
};

export type Responsible = { keyUseId: number; keyUseName: string };
export type Operations = { id: number; typeOperation: string };

export function CreateActionModal({
  open,
  onDelete,
  onClose,
  onSubmit,
  onSubmitEdit,
  onDeleteFileSuccess,
  responsibles = [],
  operations = [],
  dataActions = [],
  dataAttached = '',
  maxDescription = 100,
  maxJustification = 100,
  mode = 'create',
  editData,
  source = 'list',
  isDone = false,
}: {
  open: boolean;
  onClose: () => void;
  operation: ChronoOperation | null;
  onSubmit: (payload: { selectedOperationData: any; data: CreateActionForm }) => void;
  responsibles?: Responsible[];
  operations?: Operations[];
  dataActions?: any[];
  dataAttached?: any;
  maxDescription?: number;
  maxJustification?: number;
  mode?: 'create' | 'edit' | 'view';
  isDone?: boolean;
  editData?: any;
  source?: string;
  onSubmitEdit?: (payload: any) => void;
  onDelete?: (action: any) => void;
  onDeleteFileSuccess?: () => void;
}) {
  const { t } = useTranslation();
  const theme = useTheme();

  const [description, setDescription] = React.useState('');
  const [responsibleId, setResponsibleId] = React.useState('');
  const [operationsId, setOperationsId] = React.useState('');
  const [idOp, setIdOp] = React.useState<any>();
  const [justification, setJustification] = React.useState('');
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [attachedSizeBytes, seAttachedSizeBytes] = React.useState('');

  const today = dayjs().startOf('day');
  const { control, getValues, setValue, watch } = useFormContext<any>();
  const dueDate = watch('cronDeadLine');

  const STATUS_AVNAV_REGISTERS: Record<AvNavStatusRegistersEnum, string> = {
    [AvNavStatusRegistersEnum.Pending]: t('avnav.status.pending'),
    [AvNavStatusRegistersEnum.InDelay]: t('avnav.status.inDelay'),
    [AvNavStatusRegistersEnum.Done]: t('avnav.status.done'),
    [AvNavStatusRegistersEnum.Obsolete]: t('avnav.status.obsolete'),
    [AvNavStatusRegistersEnum.Canceled]: t('avnav.status.cancelled'),
  } as const;

  const toNumberOrNull = (value: unknown): number | null => {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string') {
      const parsed = Number(value.trim());
      return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
  };

  const getClassificationLabel = (value: unknown): string => {
    const numeric = toNumberOrNull(value);
    if (numeric === ClassificationTypesEnum.AV) return 'AV';
    if (numeric === ClassificationTypesEnum.NAV) return 'NAV';
    if (numeric === ClassificationTypesEnum.WASTE) return t('avnav.analysis.modal.waste');
    if (typeof value === 'string' && value.trim()) return value;
    return '—';
  };

  const getZoneLabel = (value: unknown): string => {
    const numeric = toNumberOrNull(value);
    if (numeric && numeric in ZONE_LABELS) return ZONE_LABELS[numeric as ZoneTypesEnum];
    if (typeof value === 'string' && value.trim()) return value;
    return '—';
  };

  React.useEffect(() => {
    if (open && mode === 'create') {
      setDescription('');
      setResponsibleId('');
      setOperationsId('');
      setJustification('');
      setSelectedFile(null);
      setValue('cronDeadLine', undefined);
    }
  }, [open, mode]);

  React.useEffect(() => {    
    if (open && mode === 'edit' && editData) {
      setDescription(editData.actionStudy.description);
      setResponsibleId(editData.actionStudy.responsible.keyUseId);
      setOperationsId(`${editData.id}|${editData.typeOperation}`);
      setJustification(editData.actionStudy.justification || '');
      setSelectedFile(isDone ? (editData.actionStudy.attachedName ? editData.actionStudy : null) : null);
      setIdOp(editData.id);
      setValue('cronDeadLine', dayjs(editData.actionStudy.deadLine).toISOString());
    }
    if (open && mode === 'view' && editData) {
      setDescription(editData.actionStudy.description);
      setResponsibleId(editData.actionStudy.responsible.keyUseId);
      setOperationsId(`${editData.id}|${editData.typeOperation}`);
      setJustification(editData.actionStudy.justification);
      setSelectedFile(editData.actionStudy);
      setIdOp(editData.id);
      seAttachedSizeBytes(editData.actionStudy.attachedSizeBytes);
      setValue('cronDeadLine', dayjs(editData.actionStudy.deadLine).toISOString());
    }
  }, [open, mode, editData]);

  const canSubmit =
    description.trim().length > 0 &&
    !!responsibleId &&
    !!operationsId &&
    !!dueDate &&
    (source !== 'pendencys' || !!justification);

  const handleSelect = (event: any) => {
    const value = event.target.value;
    const [text, id] = event.target.value.split('|');
    console.log(text);
    setOperationsId(value);
    setIdOp(id);
  };

  const selectedOperationData = React.useMemo(() => {
    return dataActions.find((item) => item.id === Number(idOp));
  }, [idOp, dataActions]);

  const handleDelete = async () => {
    alert.confirm(
      t('avnav.actions.view.deleteTitle', {
        defaultValue: `${t('avnav.alerts.deleteVideo.title')}`,
      }),
      t('avnav.actions.view.deleteSubtitle', {
        defaultValue: `${t('avnav.alerts.deleteVideo.subTitle')}`,
      }),
      async () => {
        await onDelete?.(editData?.actionStudy?.id);
      },
      () => {},
      { cancelText: t('common.no', { defaultValue: `${t('avnav.analysis.modal.alert.no')}` }) }
    );
  };

  const handleDeleteFile = async () => {
    if (mode === 'edit' && editData.actionStudy.status === 3) {
      await deleteActionAttached({
        actionId: editData.actionStudy.id,
      });

      toast.success(t('avnav.classification.alerts.delete.del'));

      setSelectedFile(null);
      seAttachedSizeBytes('');

      onDeleteFileSuccess?.();
    } else {
      setSelectedFile(null);
    }
  };

const handleRequestClose = (_event: {} , reason: "backdropClick" | "escapeKeyDown") => {
  // Se o usuário clicou fora ou apertou ESC
  if (reason === 'backdropClick' || reason === 'escapeKeyDown') {
   
    if (mode !== 'view' && mode !== 'create') {
      alert.confirm(
        t('avnav.alerts.cancel.title'),
        t('avnav.alerts.cancel.subTitle'),
        () => onClose(), 
        () => {},       
        { cancelText: t('avnav.alerts.cancel.deny') }
      );
    } else {
    
      onClose();
    }
  }
};

  function formatHHMMSSMillisecondsToSSCC(time?: string | null): string | null {
    if (typeof time !== 'string') return null;

    const normalized = time.trim().replace(',', '.');
    if (!normalized) return null;

    const lastPart = normalized.includes(':') ? normalized.split(':').pop() : normalized;
    if (!lastPart) return null;

    const secondsFloat = Number(lastPart);
    if (Number.isNaN(secondsFloat)) return null;

    let seconds = Math.floor(secondsFloat);
    let centiseconds = Math.round((secondsFloat - seconds) * 100);

    if (centiseconds === 100) {
      seconds += 1;
      centiseconds = 0;
    }

    const pad = (num: number) => String(num).padStart(2, '0');
    return `${pad(seconds)},${pad(centiseconds)}`;
  }

  return (
    <Dialog open={open} onClose={handleRequestClose} fullWidth maxWidth="md">
      <DialogTitle>
        <Typography variant="h3" fontWeight="700" color={theme.palette.card?.font}>
          {mode === 'edit'
            ? t('avnav.analysis.modal.viewmodal.edit')
            : mode === 'view'
              ? 'Visualizar ação'
              : t('avnav.accompany.modal.create.name')}
        </Typography>
        {mode !== 'create' && (
          <Box sx={{ display: 'grid', justifyContent: 'left', alignItems: 'start' }}>
            <Tag
              $status={editData?.actionStudy?.status as unknown as AvNavStatusRegistersEnum}
              $mode="avnav-registers"
            >
              {
                STATUS_AVNAV_REGISTERS[
                  editData?.actionStudy?.status as unknown as AvNavStatusRegistersEnum
                ]
              }
            </Tag>
          </Box>
        )}
      </DialogTitle>
      <DialogContent sx={{ pb: 5 }}>
        {operationsId !== '' && (
          <>
            <Paper
              variant="outlined"
              sx={{
                mb: 2,
                p: 2,
                bgcolor: (t) => (t.palette.mode === 'dark' ? '#121212' : '#f4f4f4'),
                color: (t) => (t.palette.mode === 'dark' ? '#f4f4f4' : '#5D5D5D'),
                borderRadius: 2,
              }}
            >
              <Typography variant="body2">
                <b>{t('avnav.analysis.modal.operation')}</b>
              </Typography>
              <Box mt={1.2} sx={{ opacity: 0.95 }}>
                <Typography variant="body2">
                  <b>{t('avnav.analysis.modal.typeoperation')}</b>{' '}
                  {selectedOperationData?.typeOperation ?? editData?.typeOperation}
                </Typography>
                <Typography variant="body2" mt={0.5}>
                  <b>{t('avnav.analysis.modal.times')}</b>{' '}
                  {`${t('avnav.analysis.modal.initialtime')} ${
                    formatHHMMSSMillisecondsToSSCC(selectedOperationData?.startTimeFormatted as string) ??
                    formatHHMMSSMillisecondsToSSCC(editData?.startTimeFormatted as string) ??
                    '—'
                  } • ${t('avnav.analysis.modal.finaltime')} ${
                    formatHHMMSSMillisecondsToSSCC(selectedOperationData?.endTimeFormatted as string) ??
                    formatHHMMSSMillisecondsToSSCC(editData?.endTimeFormatted as string) ??
                    '—'
                  } • ${t('avnav.analysis.modal.totaltime')} ${
                    formatHHMMSSMillisecondsToSSCC(selectedOperationData?.totalTimeFormatted as string) ??
                    formatHHMMSSMillisecondsToSSCC(editData?.totalTimeFormatted as string) ??
                    '—'
                  }`}
                </Typography>
                <Typography variant="body2" mt={0.5}>
                  <b>{t('avnav.analysis.modal.classification')}</b>{' '}
                  {getClassificationLabel(
                    selectedOperationData?.classification ?? editData?.classification
                  )}
                </Typography>
                <Typography variant="body2" mt={0.5}>
                  <b>{t('avnav.analysis.modal.zone')}</b>{' '}
                  {getZoneLabel(selectedOperationData?.workArea ?? editData?.workArea)}
                </Typography>
              </Box>
            </Paper>
          </>
        )}
        <Stack spacing={3}>
          {mode !== 'edit' && mode !== 'view' && (
            <Box sx={{ paddingTop: 1 }}>
              <TextField
                fullWidth
                select
                label={t('avnav.accompany.modal.create.operation')}
                value={operationsId}
                onChange={handleSelect}
              >
                {operations.length === 0 && (
                  <MenuItem value="" disabled>
                    — Nenhuma ação cadastrada —
                  </MenuItem>
                )}

                {operations.map((r) => (
                  <MenuItem key={r.id} value={`${r.typeOperation}|${r.id}`}>
                    {r.typeOperation}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          )}
          <Box>
            <TextField
              fullWidth
              multiline
              minRows={4}
              label={t('avnav.accompany.modal.create.description')}
              value={description}
              disabled={source === 'pendencys' || mode === 'view'}
              onChange={(e) => {
                const v = e.target.value;
                if (v.length <= maxDescription) setDescription(v);
              }}
            />
            <Typography variant="body2" sx={{ textAlign: 'right', mt: 0.5, opacity: 0.7 }}>
              {description.length}/{maxDescription}
            </Typography>
          </Box>
          <Grid2 container spacing={2}>
            <Grid2 size={6}>
              <TextField
                fullWidth
                select
                label={t('avnav.accompany.modal.create.responsible')}
                value={responsibleId}
                disabled={source === 'pendencys' || mode === 'view'}
                onChange={(e) => setResponsibleId(e.target.value)}
              >
                {responsibles.length === 0 && (
                  <MenuItem value="" disabled>
                    — Nenhum responsável cadastrado —
                  </MenuItem>
                )}

                {responsibles.map((r) => (
                  <MenuItem key={r.keyUseId} value={r.keyUseId}>
                    {r.keyUseName}
                  </MenuItem>
                ))}
              </TextField>
            </Grid2>

            <Grid2 size={6}>
              <Controller
                name="cronDeadLine"
                control={control}
                render={({ field, fieldState }) => (
                  <LocalizationProvider
                    dateAdapter={AdapterDayjs}
                    adapterLocale="pt-br"
                    localeText={ptBR.components.MuiLocalizationProvider.defaultProps.localeText}
                  >
                    <DatePicker
                      {...field}
                      label={t('avnav.accompany.modal.create.deadline')}
                      minDate={today}
                      value={field.value ? dayjs(field.value) : null}
                      disabled={source === 'pendencys' || mode === 'view'}
                      format="DD/MM/YYYY"
                      onChange={(date) =>
                        field.onChange(date ? dayjs(date).toISOString() : undefined)
                      }
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          error: !!fieldState.error,
                          helperText: fieldState.error?.message ? t(fieldState.error.message) : '',
                        },
                      }}
                    />
                  </LocalizationProvider>
                )}
              />
            </Grid2>
          </Grid2>
          {(source === 'pendencys' || mode === 'view') && (
            <>
              <Box>
                <TextField
                  fullWidth
                  multiline
                  minRows={4}
                  label={t('requests.modals.form.labelJustification')}
                  disabled={mode === 'view'}
                  value={justification}
                  onChange={(e) => {
                    const v = e.target.value;

                    console.log("VV", v);
                    
                    if (v.length <= maxJustification) setJustification(v);
                  }}
                />
                <Typography variant="body2" sx={{ textAlign: 'right', mt: 0.5, opacity: 0.7 }}>
                  {`${justification?.length ?? '0'}`}/{maxJustification}
                </Typography>
              </Box>
              <FileUpload
                file={selectedFile}
                onFileSelect={(file) => {
                  console.log('Arquivo selecionado:', file);
                  setSelectedFile(file);
                }}
                isView={mode === 'view'}
                status={editData?.actionStudy?.status}
                attachedSizeBytes={attachedSizeBytes}
                downloadFile={dataAttached}
                onDelete={handleDeleteFile}
              />
            </>
          )}
          <Divider sx={{ my: 1 }} />
          <Actions>
            <Button
              variant="outlined"
              onClick={() => {
                if (mode !== 'view' && mode !== 'create') {
                  alert.confirm(
                    t('avnav.alerts.cancel.title'),
                    t('avnav.alerts.cancel.subTitle'),
                    () => onClose(),
                    () => {},
                    { cancelText: t('avnav.alerts.cancel.deny') }
                  );
                } else {
                  onClose();
                }
              }}
            >
              {t('avnav.analysis.modal.button.cancel')}
            </Button>
            {mode === 'edit' && source === 'accompany' && (
              <Button variant="contained" onClick={handleDelete}>
                <Trash2 style={{ marginRight: '0.5rem' }} />
                {t('Excluir ação')}
              </Button>
            )}
            {mode !== 'view' && (
              <Button
                variant="contained"
                disabled={!canSubmit}
                onClick={() => {
                  const iso = getValues('cronDeadLine');
                  console.log("justification", justification);
                  
                  const payload = {
                    selectedOperationData,
                    data: {
                      description,
                      responsibleId,
                      operationsId,
                      dueDate: iso,
                      ...(source === 'pendencys' && { justification }),
                      ...(source === 'pendencys' && { attached: selectedFile }),
                    },
                    id: editData?.actionStudy?.id,
                    ...(source === 'pendencys' && {
                      studyItemId: editData?.actionStudy?.studyItemId,
                    }),
                  };

                  mode === 'edit' ? onSubmitEdit?.(payload) : onSubmit(payload);

                  setValue('cronDeadLine', undefined);
                  onClose();
                }}
              >
                {mode === 'edit' ? 'Salvar' : t('avnav.analysis.modal.button.create')}
              </Button>
            )}
          </Actions>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

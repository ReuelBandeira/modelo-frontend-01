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
import { Plus } from 'lucide-react';
import { Actions, Dialog } from '@/components/UI/Modal/styles';
import { Button } from '@/components/UI';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { Controller, useFormContext } from 'react-hook-form';
import { ptBR } from '@mui/x-date-pickers/locales';
import { useTranslation } from 'react-i18next';
import { ChronoOperation } from '@/features/AvNav/analysis/components/steps/analysis/components/operationsTable';

type CreateActionForm = {
  description: string;
  responsibleId: string;
  operationsId: string;
  dueDate?: string;
};

const workAreaMap: Record<string, string> = {
  '1': 'A',
  '2': 'AA',
  '3': 'B',
  '4': 'C',
  '5': 'D',
};

export type Responsible = { keyUseId: number; keyUseName: string };
export type Operations = { id: number; typeOperation: string };

export function CreateActionModal({
  open,
  onClose,
  // operation,
  onSubmit,
  responsibles = [],
  operations = [],
  dataActions = [],
  maxDescription = 100,
}: {
  open: boolean;
  onClose: () => void;
  operation: ChronoOperation | null;
  onSubmit: (payload: { selectedOperationData: any, data: CreateActionForm }) => void;
  responsibles?: Responsible[];
  operations?: Operations[];
  dataActions?: any[];
  maxDescription?: number;
}) {
  const { t } = useTranslation();
  const theme = useTheme();

  const [description, setDescription] = React.useState('');
  const [responsibleId, setResponsibleId] = React.useState('');
  const [operationsId, setOperationsId] = React.useState('');
  const [idOp, setIdOp] = React.useState<any>();

  const today = dayjs().startOf('day');
  const { control, getValues, setValue, watch } = useFormContext<any>();
  const dueDate = watch('cronDeadLine');

  React.useEffect(() => {
    if (open) {
      setDescription('');
      setResponsibleId('');
      setOperationsId('');
      setValue('cronDeadLine', undefined);
    }
  }, [open]);

  const canSubmit = description.trim().length > 0 && !!responsibleId && !!operationsId && !!dueDate;

  const handleConfirm = () => {
    // if (!operation) return;
    const iso = getValues('cronDeadLine') as string | undefined;

    onSubmit({
      selectedOperationData,
      data: {
        description,
        responsibleId,
        operationsId,
        dueDate: iso,
      },
    });

    setValue('cronDeadLine', undefined);
    onClose();
  };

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

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>
        <Typography variant="h3" fontWeight="700" color={theme.palette.card?.font}>
          {t('avnav.accompany.modal.create.name')}
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ pb: 5 }}>
        {operationsId !== '' && (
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
                {selectedOperationData?.typeOperation ?? '—'}
              </Typography>
              <Typography variant="body2" mt={0.5}>
                <b>Tempos:</b>{' '}
                {`${t('avnav.analysis.modal.initialtime')} ${selectedOperationData?.startTimeFormatted ?? '—'} • ${t('avnav.analysis.modal.finaltime')} ${
                  selectedOperationData?.endTimeFormatted ?? '—'
                } • ${t('avnav.analysis.modal.totaltime')} ${selectedOperationData?.totalTimeFormatted ?? '—'}`}
              </Typography>
              <Typography variant="body2" mt={0.5}>
                <b>{t('avnav.analysis.modal.classification')}</b>{' '}
                {typeof selectedOperationData?.classification === 'number'
                  ? selectedOperationData?.classification === 1
                    ? 'AV'
                    : selectedOperationData?.classification === 2
                      ? 'NAV'
                      : `${t('avnav.analysis.modal.waste')}`
                  : (selectedOperationData?.classification ?? '—')}
              </Typography>
              <Typography variant="body2" mt={0.5}>
                <b>{t('avnav.analysis.modal.zone')}</b>{' '}
                {selectedOperationData?.workArea
                  ? workAreaMap[String(selectedOperationData?.workArea)] ||
                    selectedOperationData?.workArea
                  : ''}
              </Typography>
            </Box>
          </Paper>
        )}
        <Stack spacing={3}>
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
          <Box>
            <TextField
              fullWidth
              multiline
              minRows={4}
              label={t('avnav.accompany.modal.create.description')}
              value={description}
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

          <Divider sx={{ my: 1 }} />

          <Actions>
            <Button variant="outlined" onClick={onClose}>
              {t('avnav.analysis.modal.button.cancel')}
            </Button>
            <Button
              variant="contained"
              startIcon={<Plus size={18} />}
              disabled={!canSubmit}
              onClick={handleConfirm}
            >
              {t('avnav.analysis.modal.button.create')}
            </Button>
          </Actions>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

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
  Paper,
  Grid2,
  useTheme,
  FormHelperText,
} from '@mui/material';
import { Plus } from 'lucide-react';
import { ChronoOperation } from '../operationsTable';
import { Actions, Dialog } from '@/components/UI/Modal/styles';
import { Button } from '@/components/UI';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { Controller, useFormContext } from 'react-hook-form';
import { ptBR } from '@mui/x-date-pickers/locales';
import { useTranslation } from 'react-i18next';
import { alert } from '@/store/alert';

type CreateActionForm = {
  description: string;
  responsibleId: string;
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

export function CreateActionModal({
  open,
  onClose,
  operation,
  onSubmit,
  responsibles = [],
  maxDescription = 100,
}: {
  open: boolean;
  onClose: () => void;
  operation: ChronoOperation | null;
  onSubmit: (payload: { operation: ChronoOperation; data: CreateActionForm }) => void;
  responsibles?: Responsible[];
  maxDescription?: number;
}) {
  const { t } = useTranslation();
   const theme = useTheme();
  const [description, setDescription] = React.useState('');
  const [responsibleId, setResponsibleId] = React.useState('');
  const today = dayjs().startOf('day');

  React.useEffect(() => {
    if (open) {
      setDescription('');
      setResponsibleId('');
      setValue('cronDeadLine', undefined, { shouldDirty: false, shouldValidate: false });
    }
  }, [open]);

  const { control, getValues, setValue, watch } = useFormContext<any>();
  const dueDate = watch('cronDeadLine');

  const handleConfirm = () => {
    if (!operation) return;
    const iso = (getValues('cronDeadLine') ?? undefined) as string | undefined;
    onSubmit({
      operation,
      data: { description, responsibleId, dueDate: iso },
    });
    setValue('cronDeadLine', undefined, { shouldDirty: false, shouldValidate: false });
    onClose();
  };

  const canSubmit = !!operation && description.trim().length > 0 && !!responsibleId && !!dueDate;

  const handleCancel = () => {
      alert.confirm(
        `${t('avnav.analysis.modal.alert.desirecancel')}`,
       `${t('avnav.analysis.modal.alert.excludeall')}`,
        () => {
          setValue('cronDeadLine', undefined, { shouldDirty: false, shouldValidate: false });
          onClose();
        },
        () => {},
        { cancelText: `${t('avnav.analysis.modal.alert.no')}` }
      );
    };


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
          {t('avnav.analysis.modal.create')}
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ pb: 3 }}>
        {/* Bloco de contexto da operação */}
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
          <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>
            {t('avnav.analysis.modal.operation')}
          </Typography>

          <Box mt={1.2} sx={{ opacity: 0.95 }}>
            <Typography variant="body2">
              <b>{t('avnav.analysis.modal.typeoperation')}</b> {operation?.order?.toString().padStart(2, '0')} {' '}
              {operation?.typeOperation ?? '—'}
            </Typography>
            <Typography variant="body2" mt={0.5}>
              <b>Tempos:</b>{' '}
              {`${t('avnav.analysis.modal.initialtime')} ${formatHHMMSSMillisecondsToSSCC(operation?.startTimeFormatted as string) ?? '—'} • ${t('avnav.analysis.modal.finaltime')} ${
                formatHHMMSSMillisecondsToSSCC(operation?.endTimeFormatted as string) ?? '—'
              } • ${t('avnav.analysis.modal.totaltime')} ${formatHHMMSSMillisecondsToSSCC(operation?.totalTimeFormatted as string) ?? '—'}`}
            </Typography>
            <Typography variant="body2" mt={0.5}>
              <b>{t('avnav.analysis.modal.classification')}</b>{' '}
              {typeof operation?.classification === 'number'
                ? operation?.classification === 1
                  ? 'AV'
                  : operation?.classification === 2
                    ? 'NAV'
                    : `${t('avnav.analysis.modal.waste')}`
                : (operation?.classification ?? '—')}
            </Typography>
            <Typography variant="body2" mt={0.5}>
              <b>{t('avnav.analysis.modal.zone')}</b> {operation?.workArea ? workAreaMap[String(operation?.workArea)] || operation?.workArea : ''}
            </Typography>
          </Box>
        </Paper>

        {/* Formulário */}
        <Stack spacing={2}>
          <Box>
            <TextField
              fullWidth
              multiline
              minRows={3}
              label={t('avnav.analysis.modal.form.descriptionaction')}
              value={description}
              onChange={(e) => {
                const v = e.target.value;
                if (v.length <= maxDescription) setDescription(v);
              }}
              slotProps={{ htmlInput: { maxLength: 100 } }}     
            />
            <FormHelperText>
                 <Grid2 size={6} sx={{ textAlign: 'right' }}>
                   {`${description.length}/${maxDescription}`}
                 </Grid2>
            </FormHelperText>
          </Box>

          <Grid2 container spacing={2} columns={12}>
            <Grid2 size={6}>
              <TextField
                select
                fullWidth
                label={t('avnav.analysis.modal.form.owner')}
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
                      label={t('avnav.analysis.modal.form.datelimite')}
                      minDate={today}
                      value={field.value ? dayjs(field.value) : null}
                      format="DD/MM/YYYY"
                      onChange={(date) => {
                        const iso = date ? dayjs(date).toDate().toISOString() : undefined;
                        field.onChange(iso);
                      }}
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          error: !!fieldState.error,
                          helperText: t(fieldState.error?.message as string),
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
            <Button variant="outlined" onClick={() => {
              handleCancel();
            }}>
              {t('avnav.analysis.modal.button.cancel')}
            </Button>
            <Button
              variant="contained"
              onClick={handleConfirm}
              disabled={!canSubmit}
              startIcon={<Plus size={18} />}
            >
             {t('avnav.analysis.modal.button.create')}
            </Button>
          </Actions>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

import { FormControl, FormHelperText, Grid2, InputLabel, Select, Stack } from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';
import { DataCollectionSchema } from '@/features/validations/DataCollection';
import { MenuItem } from '@/components/Menu/MenuItem';
import { useQuery } from '@tanstack/react-query';
import { GetTurns } from '@/features/Turns/services/get-turns';
import { Card } from '@/components/UI/Card';
import { cardDataCollectEnum } from '@/features/DataCollection/enums/cards';
import { useTranslation } from 'react-i18next';

export function DataCollectionForm() {
  const { t } = useTranslation();
  const { control } = useFormContext<DataCollectionSchema>();

  const { data: resultTurns } = useQuery({
    queryKey: ['Turn-List'],
    queryFn: () => GetTurns(),
  });

  return (
    <>
      <Card noMarginTop title={t(cardDataCollectEnum.Title)}>
        <Stack spacing={4}>
          <Grid2 container spacing={4} sx={{ flexGrow: 1 }}>
            <Grid2 size={6}>
              <Controller
                name="CronStudyConducted"
                control={control}
                render={({ field, fieldState }) => (
                  <FormControl fullWidth error={!!fieldState.error}>
                    <InputLabel id="CronStudyConducted-label">{t(cardDataCollectEnum.StudyOver)}</InputLabel>
                    <Select
                      {...field}
                      labelId="CronStudyConducted-label"
                      id="CronStudyConducted"
                      label="Estudo realizado durante"
                      value={field.value || ''}
                      error={!!fieldState.error}
                      sx={{
                        '& p.Mui-error': {
                          fontSize: '.75rem',
                          fontWeight: 700,
                          lineHeight: '130%',
                        },
                      }}
                    >
                      <MenuItem value="Production">{t(cardDataCollectEnum.Production)}</MenuItem>
                      <MenuItem value="NPI">NPI</MenuItem>
                    </Select>
                    {fieldState.error && (
                      <FormHelperText>{fieldState.error.message}</FormHelperText>
                    )}
                  </FormControl>
                )}
              />
            </Grid2>
            <Grid2 size={6}>
              <Controller
                name="CronTurnId"
                control={control}
                render={({ field, fieldState }) => (
                  <FormControl fullWidth error={!!fieldState.error}>
                    <InputLabel id="CronTurnId-label">{t(cardDataCollectEnum.Shift)}</InputLabel>
                    <Select
                      {...field}
                      labelId="CronTurnId-label"
                      id="turn"
                      label="Turno"
                      value={field.value ?? ''} 
                      onChange={(event) => field.onChange(event.target.value)} 
                      sx={{
                        '& p.Mui-error': {
                          fontSize: '.75rem',
                          fontWeight: 700,
                          lineHeight: '130%',
                        },
                      }}
                    >
                      {resultTurns
                        ?.filter((turn) => turn.shiName.toLowerCase() !== 'comum') // Mike - Remove a opção "comum" 11/03/25
                        ?.map((turn) => (
                          <MenuItem key={turn.shiId} value={turn.shiId}>
                            {turn.shiName}
                          </MenuItem>
                      ))}
                    </Select>
                    {fieldState.error && (
                      <FormHelperText>{fieldState.error.message}</FormHelperText>
                    )}
                  </FormControl>
                )}
              />
            </Grid2>
          </Grid2>
        </Stack>
      </Card>
    </>
  );
}

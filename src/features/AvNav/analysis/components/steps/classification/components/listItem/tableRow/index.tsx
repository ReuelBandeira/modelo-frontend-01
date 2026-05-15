import { Table } from '@components/Table';
import { Input } from '@/components/UI/Input';
import { Select } from '@/components/UI/Select';
import { IconButton } from '@/components/Menu/MenuContainer';
import { Check, Copy, PenLine, Trash2 } from 'lucide-react';
import { Controller, useFormContext } from 'react-hook-form';
import type {
  UseFieldArrayRemove,
  UseFieldArrayUpdate,
  UseFieldArrayInsert,
  UseFieldArrayAppend,
} from 'react-hook-form';
import { Chip, Stack, TextField, Tooltip, useTheme } from '@mui/material';
import { updateChronoanalysisStudyItem } from '@/services/AvNav/put-item-classification';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { CloseIcon } from '@/assets/icons/close';
import { alert } from '@/store/alert';
import { deleteChronoanalysisStudyItem } from '@/services/AvNav/del-item-classification';
import { saveChronoanalysisStudyItem } from '@/services/AvNav/post-item-classification';
import { useMemo, useRef } from 'react';
import { MaskedTimeInput } from '../../maskedTime';
import {
  formatHHMMSSMillisecondsToSSCC,
  formatTimeToHHMMSSCC,
  toDisplaySSCC,
} from '../../formatTimes';

interface Operation {
  id?: string;
  studyId?: number;
  typeOperation?: string;
  classification?: string;
  workArea?: string;
  startTimeFormatted?: string;
  endTimeFormatted?: string;
  totalTimeFormatted?: string;
  startTime?: string;
  endTime?: string;
  totalTime?: string;
  description?: string;
  isEditing?: boolean;
  isDuplicated?: boolean;
  formattedUploadedTime?: string;
}

interface CreateFormOperationsSchema {
  operations: Operation[];
}

interface Props extends Operation {
  index: number;
  update: UseFieldArrayUpdate<CreateFormOperationsSchema, 'operations'>;
  remove: UseFieldArrayRemove;
  insert: UseFieldArrayInsert<CreateFormOperationsSchema, 'operations'>;
  append: UseFieldArrayAppend<CreateFormOperationsSchema, 'operations'>;
  setOperations: React.Dispatch<React.SetStateAction<Operation[]>>;
  onRefresh?: () => void;
  onJumpToTime?: (time: string) => void;
  maskKey: string;
  noActions?: boolean;
}

const workAreaMap: Record<string, string> = {
  '1': 'A',
  '2': 'AA',
  '3': 'B',
  '4': 'C',
  '5': 'D',
};

export function OperationListTableRow({
  id,
  index,
  studyId,
  typeOperation,
  classification,
  workArea,
  startTimeFormatted,
  endTimeFormatted,
  totalTimeFormatted,
  description,
  isEditing,
  isDuplicated,
  formattedUploadedTime,
  update,
  remove,
  append,
  onRefresh,
  onJumpToTime,
  maskKey,
  noActions,
  startTime,
  endTime,
  totalTime,
}: Props) {
  const { control, getValues, trigger } = useFormContext<CreateFormOperationsSchema>();
  const theme = useTheme();
  const { t } = useTranslation();

  const originalDataRef = useRef<any>(null);

  const buildOriginalRowSnapshot = () => ({
    id,
    studyId,
    typeOperation,
    classification,
    workArea,
    startTime,
    endTime,
    totalTime,
    startTimeFormatted,
    endTimeFormatted,
    totalTimeFormatted,
    description,
    isEditing: false,
    isDuplicated: false,
  });

  const getFilteredWorkAreaMap = (maskKey: string) => {
    if (maskKey === '2') {
      return Object.fromEntries(
        Object.entries(workAreaMap).filter(([key]) => ['1', '3', '4'].includes(key))
      );
    }

    return workAreaMap;
  };

  const filteredMap = useMemo(() => getFilteredWorkAreaMap(maskKey), [maskKey]);

  const filteredOptions = useMemo(
    () => Object.entries(filteredMap).map(([value, text]) => ({ text, value })),
    [filteredMap]
  );

  function computeDuration(start?: string, end?: string) {
    if (!start || !end) return '';

    const parseToCentiseconds = (val: string) => {
      const normalized = val.replace(',', '.').trim();
      const parts = normalized.split(':');

      let hours = 0;
      let minutes = 0;
      let secondsWithCent = '0';

      if (parts.length === 3) {
        hours = Number(parts[0]) || 0;
        minutes = Number(parts[1]) || 0;
        secondsWithCent = parts[2] || '0';
      } else if (parts.length === 2) {
        minutes = Number(parts[0]) || 0;
        secondsWithCent = parts[1] || '0';
      } else {
        secondsWithCent = parts[0] || '0';
      }

      const [sec = '0', cent = '0'] = secondsWithCent.split('.');
      const seconds = Number(sec) || 0;
      const centiseconds = Number(cent.padEnd(2, '0').slice(0, 2)) || 0;

      return ((hours * 60 + minutes) * 60 + seconds) * 100 + centiseconds;
    };

    const startCs = parseToCentiseconds(start);
    const endCs = parseToCentiseconds(end);

    const diff = endCs - startCs;

    if (diff <= 0) return '';

    const totalSeconds = Math.floor(diff / 100);
    const centiseconds = diff % 100;
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (num: number) => String(num).padStart(2, '0');

    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`;
  }

  function isOkStatus(status?: number) {
    return status === 200 || status === 201 || status === 204 || status === undefined;
  }

  function parseTimeToCentiseconds(value?: string): number {
    if (!value) return 0;

    const normalized = value.replace(',', '.').trim();
    const parts = normalized.split(':');

    if (parts.length === 3) {
      const [hh = '0', mm = '0', ss = '0'] = parts;
      const hours = Number(hh) || 0;
      const minutes = Number(mm) || 0;
      const seconds = Number(ss) || 0;
      return Math.round(((hours * 3600 + minutes * 60 + seconds) + Number.EPSILON) * 100);
    }

    if (parts.length === 2) {
      const [mm = '0', ss = '0'] = parts;
      const minutes = Number(mm) || 0;
      const seconds = Number(ss) || 0;
      return Math.round(((minutes * 60 + seconds) + Number.EPSILON) * 100);
    }

    const asNumber = Number(normalized) || 0;
    return Math.round((asNumber + Number.EPSILON) * 100);
  }

  async function handleSave() {
    const isValid = await trigger(`operations.${index}`);
    if (!isValid) return;

    const values = getValues(`operations.${index}`);

    const startSSCC = values.startTimeFormatted;
    const endSSCC = values.endTimeFormatted;

    let calculatedTotalTime = '';

    if (startSSCC && endSSCC) {
      calculatedTotalTime = computeDuration(startSSCC, endSSCC);
    }

    if (!calculatedTotalTime) {
      toast.error('Tempo total inválido. Verifique início e fim.');
      return;
    }

    const updatedItem = {
      ...values,
      startTimeFormatted: formatTimeToHHMMSSCC(String(startSSCC)),
      endTimeFormatted: formatTimeToHHMMSSCC(String(endSSCC)),
      totalTime: calculatedTotalTime,
      totalTimeFormatted: calculatedTotalTime,
      id: values.id,
      studyId: values.studyId,
    };

    const payload = {
      studyId: Number(updatedItem.studyId ?? 0),
      typeOperation: String(updatedItem.typeOperation ?? ''),
      classification: Number(updatedItem.classification ?? 0),
      workArea: Number(updatedItem.workArea ?? 0),
      description: String(updatedItem.description ?? ''),
      startTime: updatedItem.startTimeFormatted,
      endTime: updatedItem.endTimeFormatted,
      totalTime: updatedItem.totalTime,
    };
    const endCentiseconds = parseTimeToCentiseconds(payload.endTime);
    const uploadedMaxCentiseconds = parseTimeToCentiseconds(String(formattedUploadedTime ?? ''));
    const shouldValidateVideoLimit = uploadedMaxCentiseconds > 0;

    // 3) Execução (POST se duplicado, senão PUT)
    try {
      if (values.isDuplicated) {
        try {
          if (shouldValidateVideoLimit && endCentiseconds > uploadedMaxCentiseconds) {
            toast.error('Tempo final, maior que tempo total do vídeo.');
          } else {
            const response = await saveChronoanalysisStudyItem(payload);

            const newId =
              response?.id ??
              response?.data?.id ??
              response?.result?.id ??
              response?.payload?.id ??
              null;

            if (isOkStatus(response?.status)) {
              toast.success('Salvo com sucesso!');
              update(index, { ...updatedItem, isEditing: false, isDuplicated: false });
              onRefresh?.();
            }

            update(index, {
              ...updatedItem,
              id: String(newId),
              isEditing: false,
              isDuplicated: false,
            });
            onRefresh?.();
          }
        } catch (error: any) {
          console.error('Erro ao salvar estudo (POST):', error);
          if (
            error?.response?.data?.message ===
            'There is overlapping intervals directly for this chronoanalysis study'
          ) {
            toast.error('Existem intervalos sobrepostos neste estudo. Verifique os tempos.');
          } else {
            toast.error(t('avnav.classification.alerts.timeAlready'));
          }
          return; // não continua pro PUT
        }
      } else {
        try {
          const idValue =
            updatedItem.id && !isNaN(Number(updatedItem.id)) ? Number(updatedItem.id) : 0;

          if (shouldValidateVideoLimit && endCentiseconds > uploadedMaxCentiseconds) {
            toast.error('Tempo final, maior que tempo total do vídeo.');
          } else {
            const response = await updateChronoanalysisStudyItem({
              id: idValue,
              ...payload,
            });

            if (isOkStatus(response?.status)) {
              const newId =
                response?.id ??
                response?.data?.id ??
                response?.result?.id ??
                response?.payload?.id ??
                null;

              update(index, {
                ...updatedItem,
                id: String(newId),
                isEditing: false,
                isDuplicated: false,
              });
              onRefresh?.();
              toast.success(t('avnav.toast.sucess') || 'Atualizado com sucesso!');
            }
          }
        } catch (error: any) {
          console.error('Erro ao salvar estudo (PUT):', error);
          if (
            error?.response?.data?.message ===
            'There is overlapping intervals directly for this chronoanalysis study'
          ) {
            toast.error(t('avnav.classification.alerts.timeAlready'));
          }
          if (error?.response?.data?.title === 'One or more validation errors occurred.') {
            toast.error('Todos os campos são obrigatórios');
          } else {
            toast.error(t('avnav.classification.alerts.timeAlready'));
          }
          return;
        }
      }
    } catch (error) {
      console.error('Erro inesperado ao salvar item:', error);
      toast.error(t('avnav.toast.error') || 'Erro ao salvar.');
    }
  }

  const handleCancel = () => {
    const values = getValues(`operations.${index}`);
    const idItem = values.id;

    if (!idItem) {
      toast.error('ID não encontrado para exclusão.');
      return;
    }

    alert.confirm(
      t('avnav.classification.alerts.delete.title'),
      t('avnav.classification.alerts.delete.subTitle'),
      async () => {
        try {
          await deleteChronoanalysisStudyItem({ id: Number(idItem) });
          remove(index);
          toast.success(t('avnav.classification.alerts.delete.success'));
          console.log('deletouuuu');

          onRefresh?.();
        } catch (error) {
          console.error('Erro ao excluir item:', error);
          toast.error(t('avnav.classification.alerts.delete.error'));
        }
      },
      () => {
        // se clicar em "Não", não faz nada
      },
      { cancelText: t('avnav.classification.alerts.delete.deny') }
    );
  };

  function handleDuplicate() {
    const current = getValues(`operations.${index}`);

    const copy = {
      ...current,
      id: undefined,
      isEditing: true,
      isDuplicated: true,
      startTime: '',
      endTime: '',
      totalTime: '',
      startTimeFormatted: '',
      endTimeFormatted: '',
      totalTimeFormatted: '',
    };

    update(index, { ...current, isEditing: false });
    append(copy);
  }

  const handleCloseEdit = () => {
    const currentData = getValues(`operations.${index}`);

    if (currentData.isDuplicated) {
      remove(index);
      return;
    }

    update(index, {
      ...(originalDataRef.current ?? buildOriginalRowSnapshot()),
      isEditing: false,
      isDuplicated: false,
    });
  };

  return (
    <Table.Row>
      <Table.Cell
        align="left"
        sx={{
          width: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
        }}
      >
        {(index + 1).toString().padStart(2, '0')}
      </Table.Cell>

      <Table.Cell
        align="left"
        sx={{
          width: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
        }}
      >
        {isEditing ? (
          <Input
            control={control}
            controlName={`operations.${index}.typeOperation`}
            label="Tipo de operação"
            hasCleanButton
            size="small"
            formType="filter"
            slotProps={{ input: { maxLength: 80 } }}
          />
        ) : (
          typeOperation
        )}
      </Table.Cell>

      <Table.Cell
        align="center"
        sx={{
          width: '10px !important',
          maxWidth: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
        }}
      >
        {isEditing ? (
          <Select
            control={control}
            controlName={`operations.${index}.classification`}
            label="Classificação"
            size="small"
            options={[
              { text: 'AV', value: '1' },
              { text: 'NAV', value: '2' },
              { text: 'DESPERDÍCIO', value: '3' },
            ]}
          />
        ) : (
          (() => {
            let label = '';
            let chipStyle = {};
            const classificationNumber = Number(classification);

            switch (classificationNumber) {
              case 1:
                label = 'AV';
                chipStyle = {
                  backgroundColor: '#0B6623',
                  color: '#fffde7',
                  fontWeight: 'bold',
                  borderRadius: '8px',
                  px: 2,
                };
                break;
              case 2:
                label = 'NAV';
                chipStyle = {
                  backgroundColor: '#ffb300',
                  color: '#000',
                  fontWeight: 'bold',
                  borderRadius: '8px',
                  px: 2,
                };
                break;
              case 3:
                label = 'DESPERDÍCIO';
                chipStyle = {
                  backgroundColor: '#ef5350',
                  color: '#000',
                  fontWeight: 'bold',
                  borderRadius: '8px',
                  px: 2,
                };
                break;
              default:
                label = classification?.toString() || '';
            }

            return (
              <Chip
                label={label}
                sx={{ ...chipStyle, minWidth: '100%', justifyContent: 'center' }}
                size="small"
              />
            );
          })()
        )}
      </Table.Cell>

      <Table.Cell
        align="left"
        sx={{
          width: '10px !important',
          maxWidth: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
        }}
      >
        {isEditing ? (
          <Select
            control={control}
            controlName={`operations.${index}.workArea`}
            label="Zona"
            size="small"
            options={filteredOptions}
          />
        ) : workArea ? (
          filteredMap[String(workArea)] || workArea
        ) : (
          ''
        )}
      </Table.Cell>

      <Table.Cell
        align="left"
        sx={{
          width: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          cursor: 'pointer',
        }}
        onClick={() => onJumpToTime?.(startTimeFormatted ?? '')}
      >
        {isEditing ? (
          <Controller
            name={`operations.${index}.startTimeFormatted`}
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                size="small"
                placeholder="00,00"
                label={t('avnav.classification.form.startTime')}
                value={toDisplaySSCC(String(field.value))}
                InputProps={{
                  inputComponent: MaskedTimeInput as any,
                  inputProps: {
                    name: field.name,
                    onAccept: (val: string) => field.onChange(val),
                  },
                }}
                inputProps={{ 'aria-label': 'start-time' }}
                sx={{
                  minWidth: 96,
                }}
              />
            )}
          />
        ) : (
          <span>{formatHHMMSSMillisecondsToSSCC(startTimeFormatted as string) || '—'}</span>
        )}
      </Table.Cell>

      <Table.Cell
        align="left"
        sx={{
          width: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
        }}
      >
        {isEditing ? (
          <Controller
            name={`operations.${index}.endTimeFormatted`}
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                size="small"
                placeholder="00,00"
                label={t('avnav.classification.form.endTime')}
                value={toDisplaySSCC(String(field.value))}
                InputProps={{
                  inputComponent: MaskedTimeInput as any,
                  inputProps: {
                    name: field.name,
                    onAccept: (val: string) => field.onChange(val),
                  },
                }}
                inputProps={{ 'aria-label': 'end-time' }}
                sx={{
                  minWidth: 96,
                }}
              />
            )}
          />
        ) : (
          <span>{formatHHMMSSMillisecondsToSSCC(endTimeFormatted as string) || '—'}</span>
        )}
      </Table.Cell>

      <Table.Cell
        align="left"
        sx={{
          width: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
        }}
      >
        {formatHHMMSSMillisecondsToSSCC(totalTimeFormatted as string) || ''}
      </Table.Cell>

      <Table.Cell
        align="left"
        sx={{
          width: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
        }}
      >
        {isEditing ? (
          <Input
            control={control}
            controlName={`operations.${index}.description`}
            label="Descrição"
            hasCleanButton
            size="small"
            formType="filter"
            slotProps={{ input: { maxLength: 200 } }}
          />
        ) : (
          description
        )}
      </Table.Cell>
      {!noActions && (
        <Table.Cell
          align="center"
          sx={{
            width: '10px !important',
            height: '4rem !important',
            borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          }}
        >
          {isEditing ? (
            <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
              <Tooltip title={t('avnav.classification.operations.table.actions.tooltips.save')}>
                <IconButton onClick={handleSave}>
                  <Check />
                </IconButton>
              </Tooltip>
              <Tooltip title={t('avnav.classification.operations.table.actions.tooltips.close')}>
                <IconButton onClick={handleCloseEdit}>
                  <CloseIcon strokeWidth={2.5} />
                </IconButton>
              </Tooltip>
            </Stack>
          ) : (
            <Stack direction="row" spacing={2}>
              <Tooltip title={t('avnav.classification.operations.table.actions.tooltips.edit')}>
                <IconButton
                  sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                  onClick={() => {
                    originalDataRef.current = buildOriginalRowSnapshot();

                    update(index, {
                      ...getValues(`operations.${index}`),
                      isEditing: true,
                    });
                  }}
                >
                  <PenLine />
                </IconButton>
              </Tooltip>
              <Tooltip
                title={t('avnav.classification.operations.table.actions.tooltips.duplicate')}
              >
                <IconButton
                  disabled={isDuplicated}
                  onClick={handleDuplicate}
                  sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                >
                  <Copy strokeWidth={2.5} />
                </IconButton>
              </Tooltip>
              <Tooltip title={t('avnav.classification.operations.table.actions.tooltips.remove')}>
                <IconButton
                  sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                  onClick={handleCancel}
                >
                  <Trash2 />
                </IconButton>
              </Tooltip>
            </Stack>
          )}
        </Table.Cell>
      )}
    </Table.Row>
  );
}

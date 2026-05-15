import { IconButton } from '@/components/Menu/MenuContainer';
import { Input } from '@/components/UI/Input';
import { Select } from '@/components/UI/Select';
import {
  CreateFormWorkInstructionSchema,
  PositionWithEditingSchema,
} from '@/features/WorkInstructions/Form/constants/form';
import {
  WorkstationAlertExcludeEnum,
  WorkstationTableTooltipsWorkstationsEnum,
} from '@/features/WorkInstructions/Form/enums';
import { getActivitys } from '@/features/WorkInstructions/services/get-activitys';
import { alert } from '@/store/alert';
import { Table } from '@components/Table';
import { Stack, Tooltip, useTheme } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { Check, Copy, PenLine, Plus, Trash2 } from 'lucide-react';
import {
  UseFieldArrayAppend,
  UseFieldArrayRemove,
  UseFieldArrayUpdate,
  UseFieldArrayInsert,
  useFormContext,
  useWatch,
} from 'react-hook-form';
import { useTranslation } from 'react-i18next';

export function InstructionsListTableRow({
  position,
  isEdit,
  activity,
  description,
  // hc,
  efficiency,
  hcYield,
  hcLine,
  frequency,
  isEditing,
  isSaving,
  append,
  update,
  remove,
  insert,
}: {
  position: number;
  isEdit?: boolean;
  isSaving?: boolean;
  append: UseFieldArrayAppend<CreateFormWorkInstructionSchema, 'positions'>;
  update: UseFieldArrayUpdate<CreateFormWorkInstructionSchema, 'positions'>;
  insert: UseFieldArrayInsert<CreateFormWorkInstructionSchema, 'positions'>;
  remove: UseFieldArrayRemove;
} & PositionWithEditingSchema) {
  const { t } = useTranslation();
  const theme = useTheme();
  const {
    clearErrors,
    control,
    getValues,
    trigger,
    formState: { errors },
  } = useFormContext<CreateFormWorkInstructionSchema>();
  const inEdit = useWatch({ control, name: 'inEdit' });

  function handleEnableEdit() {
    update(position, {
      activity,
      description,
      efficiency,
      hcYield,
      hcLine,
      // hc,
      frequency,
      isEditing: true,
    });
  }

  async function handleSave() {
    const isValid = await trigger(`positions.${position}`);
    if (!isValid) return;

    const positions = getValues('positions');
    const data = positions[position];

    update(position, { ...data, isEditing: false });

    if (errors['positions'] && errors['positions'][position]) {
      clearErrors(`positions.${position}`);
    }
  }

  function handleDuplicate() {
    const positions = getValues('positions');
    const current = positions[position];
    const copy: PositionWithEditingSchema = {
      ...current,
      isEditing: true,
    };
    append(copy);
  }

  function handleDelete() {
    remove(position);
  }

  const { data: activityResponse, isLoading: isLoadingActivity } = useQuery({
    queryKey: ['activity-options'],
    queryFn: getActivitys,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  return (
    <Table.Row id={`wi-position${position}`}>
      <Table.Cell
        align="left"
        sx={{
          width: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          P{(position + 1).toString().padStart(2, '0')}
        </div>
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
          <Select<CreateFormWorkInstructionSchema>
            id={`input-activity-${position}`}
            control={control}
            controlName={`positions.${position}.activity`}
            size="small"
            hideError
            hasAdornmentError
            label=""
            options={
              activityResponse
                ? activityResponse.map((res) => ({ text: res.activityName, value: res.activityId }))
                : []
            }
            disabled={isSaving || isLoadingActivity}
            sx={{ marginBottom: '0px !important' }}
          />
        ) : (
          activityResponse?.find((item) => item.activityId === Number(activity))?.activityName ||
          '-'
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
          <Input<CreateFormWorkInstructionSchema>
            id={`input-description-${position}`}
            control={control}
            controlName={`positions.${position}.description`}
            label=""
            slotProps={{ input: { maxLength: 100 } }}
            formType="filter"
            hasCleanButton
            size="small"
            formatData={{ pattern: /^\s+/ }}
            hideError
            hasAdornmentError
            disabled={isSaving}
          />
        ) : (
          description
        )}
      </Table.Cell>
      <Table.Cell
        align="right"
        sx={{
          width: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
        }}
      >
        {isEditing ? (
          <Input<CreateFormWorkInstructionSchema>
            id={`input-efficiency-${position}`}
            control={control}
            controlName={`positions.${position}.efficiency`}
            label=""
            formType="filter"
            hasCleanButton
            size="small"
            formatData={{ pattern: /^0+|\D/g }}
            slotProps={{
              input: {
                maxLength: 3,
                onInput: (e: React.ChangeEvent<HTMLInputElement>) => {
                  const val = e.target.value;
                  if (val === '') return;
                  const num = Number(val);
                  if (num > 100) {
                    e.target.value = val.slice(0, -1);
                  }
                },
              },
            }}
            hideError
            hasAdornmentError
            disabled={isSaving}
          />
        ) : (
          efficiency + ' %'
        )}
      </Table.Cell>
      <Table.Cell
        align="right"
        sx={{
          width: '10px !important',
          maxWidth: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
        }}
      >
        {isEditing ? (
          <Input<CreateFormWorkInstructionSchema>
            id={`input-hc-yield-${position}`}
            control={control}
            controlName={`positions.${position}.hcYield`}
            label=""
            formType="filter"
            hasCleanButton
            size="small"
            formatData={{ pattern: /^0+|\D/g }}
            slotProps={{
              input: {
                maxLength: 3,
                onInput: (e: React.ChangeEvent<HTMLInputElement>) => {
                  const val = e.target.value;
                  if (val === '') return;
                  const num = Number(val);
                  if (num > 100) {
                    e.target.value = val.slice(0, -1);
                  }
                },
              },
            }}
            hideError
            hasAdornmentError
            disabled={isSaving}
          />
        ) : (
          hcYield + ' %'
        )}
      </Table.Cell>
      <Table.Cell
        align="right"
        sx={{
          width: '10px !important',
          maxWidth: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
        }}
      >
        {isEditing ? (
          <Input<CreateFormWorkInstructionSchema>
            id={`input-hc-line-${position}`}
            control={control}
            controlName={`positions.${position}.hcLine`}
            label=""
            formType="filter"
            hasCleanButton
            size="small"
            formatData={{ pattern: /^0+|\D/g }}
            slotProps={{ input: { maxLength: 4 } }}
            hideError
            hasAdornmentError
            disabled={isSaving}
          />
        ) : (
          hcLine
        )}
      </Table.Cell>
      <Table.Cell
        align="right"
        sx={{
          width: '10px !important',
          height: '4rem !important',
          borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          borderBottom: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
        }}
      >
        {isEditing ? (
          <Input<CreateFormWorkInstructionSchema>
            id={`input-frequency-${position}`}
            control={control}
            controlName={`positions.${position}.frequency`}
            label=""
            formType="filter"
            hasCleanButton
            size="small"
            formatData={{ pattern: /^0+|\D/g }}
            slotProps={{ input: { maxLength: 4 } }}
            hideError
            hasAdornmentError
            disabled={isSaving}
          />
        ) : (
          frequency
        )}
      </Table.Cell>
      {!isEdit && (
        <Table.Cell
          align="center"
          className="sticky-right"
          sx={{
            width: '10px !important',
            height: '4rem !important',
          }}
        >
          <Stack direction="row" spacing={3} sx={{justifyContent: 'center'}}>
            {isEditing ? (
              <>
                <Tooltip title={t(WorkstationTableTooltipsWorkstationsEnum.Save)}>
                  <IconButton
                    sx={{
                      width: 28,
                      height: 28,
                      padding: '6px'
                    }}
                    onClick={handleSave}
                  >
                    <Check strokeWidth={3} />
                  </IconButton>
                </Tooltip>
                <Tooltip title={t(WorkstationTableTooltipsWorkstationsEnum.Exclude)}>
                  <IconButton
                    sx={{
                      width: 28,
                      height: 28,
                      padding: '6px'
                    }}
                    onClick={() =>
                      alert.confirm(
                        // Mensagem
                        WorkstationAlertExcludeEnum.Title,
                        t(WorkstationAlertExcludeEnum.Description),
                        handleDelete,
                        () => {}
                      )
                    }
                  >
                    <Trash2 strokeWidth={2.5} />
                  </IconButton>
                </Tooltip>
              </>
            ) : (
              <>
                <Tooltip title={t(WorkstationTableTooltipsWorkstationsEnum.Edit)}>
                  <IconButton
                    disabled={inEdit ? inEdit : false}
                    sx={{
                      width: 28,
                      height: 28,
                      padding: '6px',
                      background: '#0000 !important',
                      boxShadow: 'none !important',
                    }}
                    onClick={handleEnableEdit}
                  >
                    <PenLine strokeWidth={2.5} />
                  </IconButton>
                </Tooltip>
                <Tooltip title={t(WorkstationTableTooltipsWorkstationsEnum.Duplicate)}>
                  <IconButton
                    disabled={inEdit ? inEdit : false}
                    sx={{
                      width: 28,
                      height: 28,
                      padding: '6px',
                      background: '#0000 !important',
                      boxShadow: 'none !important',
                    }}
                    onClick={handleDuplicate}
                  >
                    <Copy strokeWidth={2.5} />
                  </IconButton>
                </Tooltip>
                <Tooltip title={t(WorkstationTableTooltipsWorkstationsEnum.Exclude)}>
                  <IconButton
                    sx={{
                      width: 28,
                      height: 28,
                      padding: '6px',
                      background: '#0000 !important',
                      boxShadow: 'none !important',
                    }}
                    onClick={() =>
                      alert.confirm(
                        // Mensagem
                        WorkstationAlertExcludeEnum.Title,
                        t(WorkstationAlertExcludeEnum.Description),
                        handleDelete,
                        () => {}
                      )
                    }
                  >
                    <Trash2 strokeWidth={2.5} />
                  </IconButton>
                </Tooltip>
                <Tooltip title={t(WorkstationTableTooltipsWorkstationsEnum.AddStation)}>
                  <IconButton
                    disabled={inEdit ? inEdit : false}
                    sx={{
                      width: 28,
                      height: 28,
                      padding: '6px',
                      background: '#0000 !important',
                      boxShadow: 'none !important',
                    }}
                    onClick={() => {
                      const newPosition = {
                        activity: '',
                        description: '',
                        efficiency: '',
                        hcYield: '',
                        hcLine: '',
                        frequency: '',
                        // hc: '',
                        isEditing: true,
                      };
                      insert(position + 1, newPosition);
                    }}
                  >
                    <Plus strokeWidth={2.5} />
                  </IconButton>
                </Tooltip>
              </>
            )}
          </Stack>
        </Table.Cell>
      )}
    </Table.Row>
  );
}

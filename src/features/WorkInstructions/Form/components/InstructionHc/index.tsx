import { WorkInstructionResponse } from '@/features/WorkInstructions/types';
import { useFormContext, useWatch } from 'react-hook-form';
import { CreateFormWorkInstructionSchema } from '../../constants/form';
import { Card } from '@/components/UI/Card';
import { Grid2 } from '@mui/material';
import { Input } from '@/components/UI/Input';
import { useTranslation } from 'react-i18next';
import { WorkstationTableHeaderHcEnum } from '../../enums';
import { useEffect } from 'react';

export interface InstructionHcProps {
  isLoadingEditData?: boolean;
  isSaving?: boolean;
  workInstruction?: WorkInstructionResponse | undefined;
  isEdit?: boolean;
}

export const InstructionHc = ({
  isLoadingEditData,
  isSaving,
  isEdit,
  // workInstruction,
}: InstructionHcProps) => {
  const { t } = useTranslation();
  const { control, setValue, resetField } = useFormContext<CreateFormWorkInstructionSchema>();
  const positionsField = useWatch({
    control,
    name: 'positions',
  });

  const monitorField = useWatch({ control, name: 'monitor' });
  const supportField = useWatch({ control, name: 'support' });
  const lineSupplyField = useWatch({ control, name: 'lineSupply' });
  const areakitField = useWatch({ control, name: 'areakit' });
  const totalLineField = useWatch({ control, name: 'totalLine' });

  useEffect(() => {
    if (positionsField.length > 0) {
      const sumOfLines =
        positionsField
          .filter((position: any) => !position.isEditing)
          .reduce(
            (acc: number, position: any) =>
              acc + (Number(position.frequency) * Number(position.hcLine) || 0),
            0
          ) || 0;
      if (sumOfLines !== 0) setValue('totalLine', sumOfLines.toString());
    } else {
      resetField('totalLine');
    }
  }, [positionsField, setValue]);

  useEffect(() => {
    const sum =
      (Number(monitorField) || 0) +
      (Number(supportField) || 0) +
      (Number(lineSupplyField) || 0) +
      (Number(areakitField) || 0) +
      (Number(totalLineField) || 0);
    if (sum === 0) {
      resetField('totalHc');
    } else {
      setValue('totalHc', sum.toString());
    }
  }, [monitorField, supportField, lineSupplyField, areakitField, totalLineField]);

  return (
    <Card title={t(WorkstationTableHeaderHcEnum.Title)}>
      <Grid2 container columnSpacing={3}>
        <Grid2 size={{ md: 2, sm: 6, xs: 12 }}>
          <Input<CreateFormWorkInstructionSchema>
            id="input-hc-monitor"
            control={control}
            controlName="monitor"
            label={t(WorkstationTableHeaderHcEnum.Monitor)}
            slotProps={{ input: { maxLength: 3 } }}
            formatData={{ pattern: /\D/g }}
            disabled={!!isLoadingEditData || !!isSaving || isEdit}
            hasCleanButton={!isEdit}
          />
        </Grid2>
        <Grid2 size={{ md: 2, sm: 6, xs: 12 }}>
          <Input<CreateFormWorkInstructionSchema>
            id="input-hc-support"
            control={control}
            controlName="support"
            label={t(WorkstationTableHeaderHcEnum.Support)}
            slotProps={{ input: { maxLength: 3 } }}
            formatData={{ pattern: /\D/g }}
            disabled={!!isLoadingEditData || !!isSaving || isEdit}
            hasCleanButton={!isEdit}
          />
        </Grid2>
        <Grid2 size={{ md: 2, sm: 6, xs: 12 }}>
          <Input<CreateFormWorkInstructionSchema>
            id="input-hc-line-supply"
            control={control}
            controlName="lineSupply"
            label={t(WorkstationTableHeaderHcEnum.LineSupply)}
            slotProps={{ input: { maxLength: 3 } }}
            formatData={{ pattern: /\D/g }}
            disabled={!!isLoadingEditData || !!isSaving || isEdit}
            hasCleanButton={!isEdit}
          />
        </Grid2>
        <Grid2 size={{ md: 2, sm: 6, xs: 12 }}>
          <Input<CreateFormWorkInstructionSchema>
            id="input-hc-areakit"
            control={control}
            controlName="areakit"
            label={t(WorkstationTableHeaderHcEnum.AreaKit)}
            slotProps={{ input: { maxLength: 3 } }}
            formatData={{ pattern: /\D/g }}
            disabled={!!isLoadingEditData || !!isSaving || isEdit}
            hasCleanButton={!isEdit}
          />
        </Grid2>
        <Grid2 size={{ md: 2, sm: 6, xs: 12 }}>
          <Input<CreateFormWorkInstructionSchema>
            id="input-hc-totalLine"
            control={control}
            controlName="totalLine"
            label={t(WorkstationTableHeaderHcEnum.TotalLineHc)}
            disabled
          />
        </Grid2>
        <Grid2 size={{ md: 2, sm: 6, xs: 12 }}>
          <Input<CreateFormWorkInstructionSchema>
            id="input-hc-totalHc"
            control={control}
            controlName="totalHc"
            label={t(WorkstationTableHeaderHcEnum.TotalHc)}
            disabled
          />
        </Grid2>
      </Grid2>
    </Card>
  );
};

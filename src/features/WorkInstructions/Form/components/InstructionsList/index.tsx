import { Table } from '@components/Table';

import { PlusIcon } from '@/assets/icons/plusIcon';
import { Button } from '@/components/UI';
import { Card } from '@/components/UI/Card';
import { InstructionsListEmptyList } from '@/features/WorkInstructions/Form/components/InstructionsList/EmptyList';
import { InstructionsListTableRow } from '@/features/WorkInstructions/Form/components/InstructionsList/TableRow';
import { CreateFormWorkInstructionSchema } from '@/features/WorkInstructions/Form/constants/form';
import { useFieldArray, useFormContext, useWatch } from 'react-hook-form';

import { InstructionsListTableSkeleton } from '@/features/WorkInstructions/Form/components/InstructionsList/TableSkeleton';
import {
  WorkstationTableHeaderWorkstationsEnum,
  WorkstationTableTooltipsWorkstationsEnum,
  WorkstationTitleWorkstationsEnum,
} from '@/features/WorkInstructions/Form/enums';
import { Box, Tooltip } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container } from './style';
import { useEffect } from 'react';

export interface InstructionsListProps {
  isLoadingEditData?: boolean;
  isSaving?: boolean;
  isEdit?: boolean;
  isError?: boolean;
}

export function InstructionsList({
  isLoadingEditData,
  isSaving,
  isEdit,
  isError,
}: InstructionsListProps) {
  const { t } = useTranslation();
  const { control, setValue } = useFormContext<CreateFormWorkInstructionSchema>();
  const inEdit = useWatch({ control, name: 'inEdit' });

  const positions = useWatch({ control, name: 'positions' });

  useEffect(() => {
    const anyInEdit = positions?.some((pos) => pos?.isEditing === true);
    setValue('inEdit', anyInEdit);
  }, [positions, setValue]);

  const { fields, append, update, remove, insert } = useFieldArray({
    control,
    name: 'positions',
  });

  function handleAddPosition() {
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
    append(newPosition);
  }

  const descriptionCard = (
    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
      <span>{t(WorkstationTitleWorkstationsEnum.Description)}</span>
      {!isEdit && (
        <Tooltip title={t(WorkstationTableTooltipsWorkstationsEnum.AddStation)}>
          <Button
            variant="contained"
            buttonType="square"
            type="button"
            sx={{ marginTop: '.75rem' }}
            onClick={handleAddPosition}
            disabled={inEdit === true ? true : false}
          >
            <PlusIcon size="medium" />
          </Button>
        </Tooltip>
      )}
    </Box>
  );

  return (
    <Card
      title={WorkstationTitleWorkstationsEnum.Title}
      description={descriptionCard}
      descriptionStyles={{ marginBottom: '1rem' }}
      wrapperStyles={{ marginBottom: '1rem' }}
    >
      <Container $minWidth={fields.length === 0 && !isLoadingEditData ? '37.5rem' : '80rem'}>
        <Table.Content>
          <Table.Head>
            <Table.Row>
              <Table.Cell align="left" sx={{ width: 115, maxWidth: 115 }}>
                {t(WorkstationTableHeaderWorkstationsEnum.Position)}
              </Table.Cell>
              <Table.Cell align="left" sx={{ width: 199, maxWidth: 199 }}>
                {t(WorkstationTableHeaderWorkstationsEnum.Activity)}
              </Table.Cell>
              <Table.Cell align="left" sx={{ width: 448, maxWidth: 448 }}>
                {t(WorkstationTableHeaderWorkstationsEnum.Description)}
              </Table.Cell>
              <Table.Cell align="right" sx={{ width: 177, maxWidth: 177 }}>
                {t(WorkstationTableHeaderWorkstationsEnum.Efficiency) + `${' %'}`}
              </Table.Cell>
              <Table.Cell align="right" sx={{ width: 173, maxWidth: 173 }}>
                {'Yield %'}
              </Table.Cell>
              <Table.Cell align="right" sx={{ width: 194, maxWidth: 194 }}>
                {t(WorkstationTableHeaderWorkstationsEnum.LineHc)}
              </Table.Cell>
              <Table.Cell align="right" sx={{ width: 190, maxWidth: 190 }}>
                {t(WorkstationTableHeaderWorkstationsEnum.Frequency)}
              </Table.Cell>
              {!isEdit && (
                <Table.Cell align="center" className="sticky-right" $isHeader>
                  {t(WorkstationTableHeaderWorkstationsEnum.Actions)}
                </Table.Cell>
              )}
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {fields.length > 0 &&
              !isLoadingEditData &&
              fields.map((position, index) => (
                <InstructionsListTableRow
                  key={`${position.id}-${index}`}
                  position={index}
                  isSaving={isSaving}
                  append={append}
                  update={update}
                  insert={insert}
                  remove={remove}
                  isEdit={isEdit}
                  {...position}
                />
              ))}
            {fields.length === 0 && !isLoadingEditData && (
              <InstructionsListEmptyList error={isError} />
            )}
            {isLoadingEditData && <InstructionsListTableSkeleton />}
          </Table.Body>
        </Table.Content>
      </Container>
    </Card>
  );
}

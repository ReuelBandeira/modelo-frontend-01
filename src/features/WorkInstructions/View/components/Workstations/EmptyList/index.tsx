import {
  EmptyStateContainer,
  EmptyStateDescription,
} from '@/features/WorkInstructions/Form/components/InstructionsList/EmptyList/style';
import { Table } from '@components/Table';

import { WorkstationTableEmptyWorkstationsViewEnum } from '@/features/WorkInstructions/Form/enums';
import { BoldDescription } from '@/features/WorkInstructions/View/components/Workstations/EmptyList/style';
import { NoItemsIcon } from '@/assets/icons/noItems';
import { useTranslation } from 'react-i18next';

export function InstructionsListEmptyWorkstations() {
  const { t } = useTranslation();
  return (
    <Table.Row sx={{ backgroundColor: '#F6F6F6' }}>
      <Table.Cell colSpan={6} align="center">
        <EmptyStateContainer>
          <NoItemsIcon />
          <EmptyStateDescription>
            <div>
              {t(WorkstationTableEmptyWorkstationsViewEnum.Start)}{' '}
              <BoldDescription>
                {t(WorkstationTableEmptyWorkstationsViewEnum.StartBold)}
              </BoldDescription>
            </div>
            {t(WorkstationTableEmptyWorkstationsViewEnum.End)}
          </EmptyStateDescription>
        </EmptyStateContainer>
      </Table.Cell>
    </Table.Row>
  );
}

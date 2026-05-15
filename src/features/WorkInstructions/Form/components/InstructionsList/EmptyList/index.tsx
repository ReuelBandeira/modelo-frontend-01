import {
  BoldDescription,
  EmptyStateContainer,
  EmptyStateDescription,
} from '@/features/WorkInstructions/Form/components/InstructionsList/EmptyList/style';
import { Table } from '@components/Table';

import { WorkstationTableEmptyWorkstationsEnum } from '@/features/WorkInstructions/Form/enums';
import { NoItemsIcon } from '@/assets/icons/noItems';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/material';

interface InstructionsListEmptyListProps {
  error?: boolean;
}

export function InstructionsListEmptyList({ error }: InstructionsListEmptyListProps) {
  const { t } = useTranslation();
   const theme = useTheme();
  return (
    <Table.Row
      sx={{
        backgroundColor: `${theme.palette.default.whiteBlack} !important`,
        border: error ? `1px solid ${theme.palette.error[500]}` : '',
      }}
    >
      <Table.Cell colSpan={12} align="center">
        <EmptyStateContainer>
          <NoItemsIcon />
          <EmptyStateDescription $color={error ? theme.palette.error[500] : undefined}>
            <div>
              {t(WorkstationTableEmptyWorkstationsEnum.Start)}{' '}
              <BoldDescription $color={error ? theme.palette.error[500] : undefined}>
                {t(WorkstationTableEmptyWorkstationsEnum.StartBold)}
              </BoldDescription>
            </div>
            {t(WorkstationTableEmptyWorkstationsEnum.End)}
          </EmptyStateDescription>
        </EmptyStateContainer>
      </Table.Cell>
    </Table.Row>
  );
}

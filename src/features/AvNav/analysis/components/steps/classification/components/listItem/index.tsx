import { Table } from '@components/Table';
import { useFieldArray, useFormContext } from 'react-hook-form';
import { OperationListTableRow } from './tableRow';
import { Container } from '@/features/WorkInstructions/Form/components/InstructionsList/style';
import { useEffect } from 'react';
import {
  BoldDescription,
  EmptyStateContainer,
  EmptyStateDescription,
} from '@/features/WorkInstructions/Form/components/InstructionsList/EmptyList/style';
import { NoItemsIcon } from '@/assets/icons/noItems';
import { useTranslation } from 'react-i18next';
import { Box, TablePaginationOwnProps } from '@mui/material';

type OperationListProps = {
  operations: any[];
  setOperations: React.Dispatch<React.SetStateAction<any[]>>;
  onRefresh?: () => void;
  onJumpToTime?: (time: string) => void;
  maskKey: string;
  noActions?: boolean;
  formattedUploadedTime?: string;
  pagination?: {
    count: TablePaginationOwnProps['count'];
    rowsPerPage: TablePaginationOwnProps['rowsPerPage'];
    page: TablePaginationOwnProps['page'];
    onPageChange: TablePaginationOwnProps['onPageChange'];
    rowsPerPageOptions?: TablePaginationOwnProps['rowsPerPageOptions'];
    onRowsPerPageChange?: TablePaginationOwnProps['onRowsPerPageChange'];
  };
};


const SCROLL_AFTER = 15;
const ESTIMATED_ROW_HEIGHT = 56;
const MAX_BODY_HEIGHT = SCROLL_AFTER * ESTIMATED_ROW_HEIGHT;

export function OperationList({
  operations,
  setOperations,
  onRefresh,
  onJumpToTime,
  maskKey,
  noActions,
  pagination,
  formattedUploadedTime
}: OperationListProps) {
  const { t } = useTranslation();

  const { control, reset } = useFormContext<any>();

  const { fields, insert, remove, update, append } = useFieldArray({
    control,
    name: 'operations',
  });

  useEffect(() => {
    reset({ operations: operations ?? [] });
  }, [operations, reset]);

  const enableScroll = fields.length > SCROLL_AFTER;


  return (
    <Container>
      <Box
        sx={{
          maxHeight: enableScroll ? MAX_BODY_HEIGHT : 'none',
          overflowY: enableScroll ? 'auto' : 'visible',
          overflowX: 'hidden',
        }}
      >
        <Table.Content>
          <Table.Head>
            <Table.Row>
              <Table.Cell align="center" sx={{ width: 90, maxWidth: 90 }}>
                {t('avnav.classification.operations.table.order')}
              </Table.Cell>
              <Table.Cell align="left" sx={{ width: 500, maxWidth: 500 }}>
                {t('avnav.classification.operations.table.typeOperation')}
              </Table.Cell>
              <Table.Cell align="left" sx={{ width: 199, maxWidth: 199 }}>
                {t('avnav.classification.operations.table.classification')}
              </Table.Cell>
              <Table.Cell align="center" sx={{ width: 199, maxWidth: 199 }}>
                {t('avnav.classification.operations.table.workZone')}
              </Table.Cell>
              <Table.Cell align="center" sx={{ width: 600, maxWidth: 600 }}>
                {t('avnav.classification.operations.table.startTime')}
              </Table.Cell>
              <Table.Cell align="center" sx={{ width: 600, maxWidth: 600 }}>
                {t('avnav.classification.operations.table.endTime')}
              </Table.Cell>
              <Table.Cell align="center" sx={{ width: 199, maxWidth: 199 }}>
                {t('avnav.classification.operations.table.totalTime')}
              </Table.Cell>
              <Table.Cell align="left" sx={{ width: 500, maxWidth: 500 }}>
                {t('avnav.classification.operations.table.description')}
              </Table.Cell>
              {!noActions && (
                <Table.Cell align="center" sx={{ width: 199, maxWidth: 199 }}>
                  {t('avnav.classification.operations.table.actions.name')}
                </Table.Cell>
              )}
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {fields.length > 0 ? (
              fields.map((field, idx) => (
                <OperationListTableRow
                  key={field.id}
                  index={idx}
                  {...field}
                  update={update}
                  remove={remove}
                  insert={insert}
                  append={append}
                  onRefresh={onRefresh}
                  onJumpToTime={onJumpToTime}
                  setOperations={setOperations}
                  maskKey={maskKey}
                  noActions={noActions}
                  formattedUploadedTime={formattedUploadedTime}
                />
              ))
            ) : (
              <Table.Row>
                <Table.Cell colSpan={noActions ? 8 : 9} align="center" sx={{ padding: '2rem', color: '#888' }}>
                  <EmptyStateContainer>
                    <NoItemsIcon />
                    <EmptyStateDescription>
                      <div>
                        <BoldDescription>{t('avnav.analysis.empty.operationlist')}</BoldDescription>
                      </div>
                      <div
                        style={{
                          display:'flex',
                          marginTop: '.5rem'
                        }}
                      >
                        {t('avnav.analysis.empty.classify')}
                      </div>
                    </EmptyStateDescription>
                  </EmptyStateContainer>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table.Content>
         {
            pagination ? 
            <Table.Pagination
              count={pagination.count}
              onPageChange={pagination.onPageChange}
              page={pagination.page}
              rowsPerPage={pagination.rowsPerPage}
              rowsPerPageOptions={pagination.rowsPerPageOptions}
              onRowsPerPageChange={pagination.onRowsPerPageChange}
            />
            : ''
          }
      </Box>
    </Container>
  );
}

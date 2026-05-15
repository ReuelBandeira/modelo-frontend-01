import { GetRequests } from '@/features/Requests/services/get-requests';
import { Table } from '@components/Table';
import { useQuery } from '@tanstack/react-query';
import { RequestsTableRow } from './TableRow';

import { NotFoundIcon } from '@assets/icons/notFound.tsx';
import AddIcon from '@mui/icons-material/Add';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';

import { EmptyState } from '@/components/EmptyState';
import { TableHeaderEnum } from '@/features/Requests/enums';
import { NoRequestRegisteredEnum } from '@/features/Requests/enums/empty-state';
import { useRequestParams } from '@/features/Requests/hooks/useParams';
import { RequestResponse } from '@/features/Requests/types/requests';
import { useSortStore } from '@/store/sort';
import {
  EmptyStateContainer,
  // NotFound,
} from '@features/Requests/components/List/components/Table/styles';
import { ChangeEvent, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../Header/styles';
import { RequestsTableSkeleton } from './TableSkeleton';
import { NotFoundCollectionEnum } from '@/features/Collections/enums/empty-state';

interface RequestTableProps {
  onCreate: () => void;
}

export function RequestsTable({ onCreate }: RequestTableProps) {
  const { t } = useTranslation();
  const { page, limit, reqStatus, reqCode, reqWorInsDocNumber, setSearchParams } =
    useRequestParams();

  const { sortList, toggleSortOrder } = useSortStore();
  const [requests, setRequests] = useState<RequestResponse[]>();

  const { data: result, isLoading } = useQuery({
    queryKey: ['Request-List', page, limit, reqCode, reqWorInsDocNumber, reqStatus],
    queryFn: () =>
      GetRequests({
        page: page,
        limit: limit,
        CronStatus: reqStatus,
        Code: reqCode,
        WorInsDocNumber: reqWorInsDocNumber,
      }),
  });

  function handlePaginate(pageIndex: number) {
    setSearchParams((prev) => {
      prev.set('page', (pageIndex + 1).toString());

      return prev;
    });
  }

  function handlePerPage(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setSearchParams((prev) => {
      prev.set('limit', event.target.value.toString());
      prev.set('page', '1');

      return prev;
    });
  }

  function handleSortColumns(column: keyof RequestResponse) {
    toggleSortOrder();

    if (result?.data) setRequests(sortList(result.data, column));
  }
  useEffect(() => {
    setRequests(result?.data);
  }, [result]);

  if (requests && requests.length === 0 && !reqCode && !reqStatus && !reqWorInsDocNumber) {
    return (
      <EmptyStateContainer>
        <EmptyState.Title>{t(NoRequestRegisteredEnum.Title)}</EmptyState.Title>
        <EmptyState.Description>
          {t(NoRequestRegisteredEnum.Description)}{' '}
          <strong>{t(NoRequestRegisteredEnum.Button)}</strong>.
        </EmptyState.Description>
        <Button type="button" onClick={onCreate} startIcon={<AddIcon />} variant="contained">
          {t(NoRequestRegisteredEnum.Button)}
        </Button>
      </EmptyStateContainer>
    );
  }

  if (requests && requests.length === 0 && (!!reqCode || !!reqStatus || !!reqWorInsDocNumber)) {
    return (
      <EmptyStateContainer>
        <NotFoundIcon />
        <EmptyState.Title>{t(NotFoundCollectionEnum.Title)}</EmptyState.Title>
      </EmptyStateContainer>
    );
  }

  return (
    <Table.Container>
      <Table.Content>
        <Table.Head>
          <Table.Row>
            <Table.Cell align="left" sx={{ width: 521, maxWidth: 521, position: 'relative' }}>
              {t(TableHeaderEnum.Product)}
              <UnfoldLessIcon
                onClick={() => handleSortColumns('cronProduct')}
                sx={{ position: 'absolute', right: '.4375rem', cursor: 'pointer' }}
              />
            </Table.Cell>
            <Table.Cell align="left" sx={{ width: 227, maxWidth: 227, position: 'relative' }}>
              {t(TableHeaderEnum.WorkInstruction)}
              <UnfoldLessIcon
                onClick={() => handleSortColumns('workInstructionDoc')}
                sx={{ position: 'absolute', right: '.4375rem', cursor: 'pointer' }}
              />
            </Table.Cell>
            <Table.Cell
              align="center"
              sx={{ width: 227, maxWidth: 227, position: 'relative', cursor: 'pointer' }}
            >
              {t(TableHeaderEnum.ITReview)}
              <UnfoldLessIcon
                onClick={() => handleSortColumns('workInstructionNumber')}
                sx={{ position: 'absolute', right: '.4375rem', cursor: 'pointer' }}
              />
            </Table.Cell>
            <Table.Cell align="center" sx={{ width: 227, maxWidth: 227, position: 'relative' }}>
              {t(TableHeaderEnum.StudyReview)}
              <UnfoldLessIcon
                onClick={() => handleSortColumns('cronStudyReview')}
                sx={{ position: 'absolute', right: '.4375rem', cursor: 'pointer' }}
              />
            </Table.Cell>
            <Table.Cell align="center" sx={{ width: 227, maxWidth: 227, position: 'relative' }}>
              {t(TableHeaderEnum.Deadline)}
              <UnfoldLessIcon
                onClick={() => handleSortColumns('cronDeadLine')}
                sx={{ position: 'absolute', right: '.4375rem', cursor: 'pointer' }}
              />
            </Table.Cell>
            <Table.Cell align="center" sx={{ width: '12.8125rem', minWidth: '12.8125rem' }}>
              {t(TableHeaderEnum.Status)}
            </Table.Cell>
            <Table.Cell align="center">{t(TableHeaderEnum.Actions)}</Table.Cell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {requests &&
            !isLoading &&
            requests.map((req) => <RequestsTableRow key={req.cronId} {...req} />)}
          {isLoading && <RequestsTableSkeleton />}
        </Table.Body>
      </Table.Content>
      {result && result.data.length > 0 && (
        <Table.Pagination
          rowsPerPageOptions={[10, 15, 20, 25]}
          onRowsPerPageChange={handlePerPage}
          count={result.count}
          rowsPerPage={result.limit}
          page={result.page}
          onPageChange={(_, page) => handlePaginate(page)}
        />
      )}
    </Table.Container>
  );
}

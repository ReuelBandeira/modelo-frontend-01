import BigNumber from 'bignumber.js';
import dayjs from 'dayjs';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';

import { SxProps } from '@mui/material';
import { Theme } from '@mui/system';

import { useQuery } from '@tanstack/react-query';

import { Table, TableProps } from '@components/UI/Table';
import { Tag } from '@components/UI/Tag';

import { GetCollections } from '@features/Collections/services/get-collections';

import arrowDownLOB from '@assets/icons/arrowDownLOB.svg';
import arrowUpLOB from '@assets/icons/arrowUpLOB.svg';
import { NotFoundIcon } from '@assets/icons/notFound.tsx';
import { SquareLOB } from '@assets/icons/squareLOB';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';

import { useSortStore } from '@/store/sort';

import { EmptyState } from '@components/EmptyState';
import { CollectionActions } from '@features/Collections/components/List/components/CollectionActions';
import { ModalEditCollection } from '@features/Collections/components/List/components/ModalEdit';
import { EmptyStateContainer } from '@features/Collections/components/List/components/Table/styles';

import { NoCollectionRegisteredEnum } from '@features/Collections/enums/empty-state';
import { STATUS_COLLECT } from '@features/Collections/enums/status';

import { TablesEnum } from '@/features/Cronoanalysis/enums/tables';
import { useCollectionParams } from '@features/Collections/hooks/useParams';
import { CollectionResponse } from '@features/Collections/types/collections';
import { useTranslation } from 'react-i18next';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';

type EditModalProps = {
  status: boolean;
  id: number | null;
};

export function CollectionsTable() {
  const { t } = useTranslation();
  const { page, limit, reqStatus, reqCode, reqWorInsDocNumber, setSearchParams } =
    useCollectionParams();

  const { sortList, toggleSortOrder } = useSortStore();
  const navigate = useSafeNavigate();
  const [requests, setCollections] = useState<CollectionResponse[]>();
  const [openEditModal, setOpenEditModal] = useState<EditModalProps>({
    id: null,
    status: false,
  });

  const { data: result, isLoading } = useQuery({
    queryKey: ['Collection-List', page, limit, reqCode, reqWorInsDocNumber, reqStatus],
    queryFn: () =>
      GetCollections({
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

  function handleSortColumns(column: keyof CollectionResponse) {
    toggleSortOrder();

    if (result?.count) setCollections(sortList(result.data, column));
  }

  useEffect(() => {
    setCollections(result?.data);
  }, [result]);

  function IconLOB(value: number) {
    if (value === 0) return <SquareLOB $type="gray" />;
    if (new BigNumber(value).isGreaterThanOrEqualTo(85)) return <img src={arrowUpLOB} />;
    if (new BigNumber(value).isGreaterThanOrEqualTo(75)) return <SquareLOB $type="yellow" />;
    return <img src={arrowDownLOB} />;
  }

  function handleOpenPreview(data: CollectionResponse) {
    // setOpenEditModal({ status: true, id: data.cronId });
    navigate('/cronoanalysis/study-validation', { state: { cronId: data.cronId } });
  }

  function closeClosePreview() {
    setOpenEditModal({ status: false, id: null });
  }

  function handleRedirectDataCollection(data: CollectionResponse) {
    navigate('/cronoanalysis/data-collection', { state: { codRequest: data.cronId } });
  }

  function handleRedirectStudyValidation(data: CollectionResponse) {
    navigate('/cronoanalysis/study-validation', { state: { cronId: data.cronId } });
  }

  const headers = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: 'LOB',
        props: { sx: { width: '3.8125rem', maxWidth: '3.8125rem', minWidth: '3.8125rem' } },
      },
      {
        children: (
          <>
            {t(TablesEnum.Product)}
            <UnfoldLessIcon
              onClick={() => handleSortColumns('cronProduct')}
              sx={{ position: 'absolute', right: '.4375rem', cursor: 'pointer' }}
            />
          </>
        ),
        props: {
          align: 'left',
          sx: { width: '29.9375rem', maxWidth: '29.9375rem', position: 'relative' },
        },
      },
      {
        children: (
          <>
            {t(TablesEnum.WorkInstruction)}
            <UnfoldLessIcon
              onClick={() => handleSortColumns('workInstructionDoc')}
              sx={{ position: 'absolute', right: '.4375rem', cursor: 'pointer' }}
            />
          </>
        ),
        props: {
          align: 'left',
          sx: {
            width: '14.1875rem',
            maxWidth: '14.1875rem',
            minWidth: '14.1875rem',
            position: 'relative',
          },
        },
      },
      {
        children: (
          <>
            {t(TablesEnum.ITReview)}
            <UnfoldLessIcon
              onClick={() => handleSortColumns('workInstructionNumber')}
              sx={{ position: 'absolute', right: '.4375rem', cursor: 'pointer' }}
            />
          </>
        ),
        props: { sx: { width: '14.1875rem', maxWidth: '14.1875rem', position: 'relative' } },
      },
      {
        children: (
          <>
            {t(TablesEnum.StudyReview)}
            <UnfoldLessIcon
              onClick={() => handleSortColumns('cronStudyReview')}
              sx={{ position: 'absolute', right: '.4375rem', cursor: 'pointer' }}
            />
          </>
        ),
        props: {
          align: 'left',
          sx: { width: '14.1875rem', maxWidth: '14.1875rem', position: 'relative' },
        },
      },
      {
        children: (
          <>
            {t(TablesEnum.Deadline)}
            <UnfoldLessIcon
              onClick={() => handleSortColumns('cronDeadLine')}
              sx={{ position: 'absolute', right: '.4375rem', cursor: 'pointer' }}
            />
          </>
        ),
        props: { sx: { width: '14.1875rem', maxWidth: '14.1875rem', position: 'relative' } },
      },
      {
        children: 'Status',
        props: { sx: { width: '12.8125rem', minWidth: '12.8125rem' } },
      },
      {
        children: `${t(TablesEnum.Actions)}`,
      },
    ];
    return list;
  }, [t, requests]);

  const tableData = useMemo((): TableProps['data'] => {
    if (!requests) return [[]];

    return requests.map((request): TableProps['data'][number] => [
      {
        children: IconLOB(request.cronLob * 100),
        props: { sx: { display: 'flex', justifyContent: 'center', alignItems: 'center' } },
      },
      { children: request.cronProduct, props: { align: 'left' } },
      { children: request.workInstructionDoc },
      { children: request.workInstructionNumber },
      { children: request.cronStudyReview },
      { children: dayjs(request.cronDeadLine).format('DD/MM/YYYY') },
      {
        children: (
          <Tag $status={request.cronStatus} $mode="collection">
            {STATUS_COLLECT[request.cronStatus]}
          </Tag>
        ),
        props: { sx: { paddingInline: 0 } },
      },
      {
        children: (
          <CollectionActions
            status={request.cronStatus}
            onCollect={() => handleRedirectDataCollection(request)}
            onPreview={() => handleOpenPreview(request)}
            onStudyValidation={() => handleRedirectStudyValidation(request)}
          />
        ),
      },
    ]);
  }, [requests]);

  const skeleton = useMemo(() => {
    const sxDefault: SxProps<Theme> = { height: '3.083125rem' };
    const list: TableProps['skeleton'] = {
      rows: 10,
      columns: [
        {
          skeletonProps: { width: '100%', height: '1.5rem' },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '100%', height: '1.5rem' },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '100%', height: '1.5rem' },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '100%', height: '1.5rem' },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '100%', height: '1.5rem' },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '100%', height: '1.5rem' },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '100%', height: '1.5rem' },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '100%', height: '1.5rem' },
          cellProps: { sx: { ...sxDefault } },
        },
      ],
    };
    return list;
  }, []);

  if (requests && requests.length === 0 && !reqCode && !reqStatus && !reqWorInsDocNumber) {
    return (
      <EmptyStateContainer>
        <EmptyState.Title>{NoCollectionRegisteredEnum.Title}</EmptyState.Title>
      </EmptyStateContainer>
    );
  }

  if (requests && requests.length === 0 && (!!reqCode || !!reqStatus || !!reqWorInsDocNumber)) {
    return (
      <EmptyStateContainer>
        <NotFoundIcon />
        <EmptyState.Title>Sem resultados para essa busca</EmptyState.Title>
      </EmptyStateContainer>
    );
  }

  return (
    <>
      <Table
        headers={headers}
        data={tableData}
        skeleton={skeleton}
        isLoading={isLoading}
        pagination={
          result && !isLoading
            ? {
                rowsPerPageOptions: [10, 15, 20, 25],
                onRowsPerPageChange: handlePerPage,
                count: result.count,
                rowsPerPage: result.limit,
                page: result.page,
                onPageChange: (_, page) => handlePaginate(page),
              }
            : undefined
        }
      />

      {openEditModal.status && (
        <ModalEditCollection
          isOpen={openEditModal.status}
          handleClose={closeClosePreview}
          labelField="Filial"
          id={openEditModal.id!}
        />
      )}
    </>
  );
}

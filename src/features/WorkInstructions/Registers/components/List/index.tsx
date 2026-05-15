import { EmptyState } from '@/components/EmptyState';
import { Actions, MenuActions } from '@/components/UI/MenuActions';
import { Table, TableProps } from '@/components/UI/Table';
import { Tag } from '@/components/UI/Tag';
import { DefaulStatusEnum } from '@/enums/status';
import { QueryKeysEnum } from '@/features/WorkInstructions/enums/query-keys';
import { HeaderTagEnum } from '@/features/WorkInstructions/Form/enums';
import {
  WorkstationListActionsEnum,
  WorkstationListHeaderEnum,
} from '@/features/WorkInstructions/Form/enums/list';
import { useParams } from '@/features/WorkInstructions/hooks/useParams';
import { getWorkInstructions } from '@/features/WorkInstructions/services';
import { SxProps } from '@mui/material';
import { Theme } from '@mui/system';
import { useQuery } from '@tanstack/react-query';
import { ChangeEvent, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/UI';
import { ButtonsEnum, NotFoundEnum } from '@/enums';
import { NoRegisteredEnum } from '@/features/WorkInstructions/Registers/enums/empty-state';
import { NotFoundIcon } from '@assets/icons/notFound.tsx';
import AddIcon from '@mui/icons-material/Add';
import { 
  EmptyStateContainer, 
  // NotFound 
} from './styles';
import { useAuthStore } from '@/store/auth';

export interface WorkInstructionRegistersListProps {
  onView: (id: number) => void;
  onEdit: (id: number) => void;
  onCreate: () => void;
  onDuplicate: (id: number) => void;
}

export function WorkInstructionRegistersList({
  onEdit,
  onView,
  onCreate,
  onDuplicate
}: WorkInstructionRegistersListProps) {
  const { hasRole } = useAuthStore();
  const { t, i18n } = useTranslation();

  const { page, limit, worInsProductCode, worInsDocNumber, worInsStatus, setSearchParams } =
    useParams();

  const { data: result, isLoading } = useQuery({
    queryKey: [QueryKeysEnum.List, page, limit, worInsProductCode, worInsDocNumber, worInsStatus],
    queryFn: () =>
      getWorkInstructions({ page, limit, worInsProductCode, worInsDocNumber, worInsStatus }),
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

  const headers = useMemo(() => {
    const sxDefault: SxProps<Theme> = { paddingBlock: '0.625rem !important' };
    const list: TableProps['headers'] = [
      {
        children: t(WorkstationListHeaderEnum.MainProduct),
        props: { align: 'left', sx: { width: '809px', maxWidth: '809px', ...sxDefault } },
      },
      {
        children: t(WorkstationListHeaderEnum.DocumentNumber),
        props: { align: 'left', sx: { width: '345px', maxWidth: '345px', ...sxDefault } },
      },
      {
        children: t(WorkstationListHeaderEnum.ITReview),
        props: { align: 'left', sx: { width: '209px', maxWidth: '209px', ...sxDefault } },
      },
      {
        children: t(WorkstationListHeaderEnum.Status),
        props: { align: 'center', sx: { width: '203px', maxWidth: '203px', ...sxDefault } },
      },
      {
        children: t(WorkstationListHeaderEnum.Actions),
        props: { align: 'center', sx: { width: '82px', maxWidth: '82px', ...sxDefault } },
      },
    ];
    return list;
  }, [t, i18n.language]);

  const tableData = useMemo(() => {
    if (!result) return [];
    const list: TableProps['data'] = result.data.map((workInstruction) => [
      {
        children: `${workInstruction.worInsProduct.proCode} - ${workInstruction.worInsProduct.proName}`,
        props: { align: 'left' },
      },
      {
        children: workInstruction.worInsDocNumber,
        props: { align: 'right' },
      },
      {
        children: workInstruction.worInsReviewNumber,
        props: { align: 'right' },
      },
      {
        children: (
          <Tag
            $status={
              workInstruction.worInsStatus ? DefaulStatusEnum.Enabled : DefaulStatusEnum.Disabled
            }
            $mode="workInstruction"
          >
            {t(workInstruction.worInsStatus ? HeaderTagEnum.Active : HeaderTagEnum.Inactive)}
          </Tag>
        ),
        props: { align: 'right' },
      },
      {
        children: (
          <MenuActions
            actions={
              [
                hasRole('workinstruction:view') && {
                  name: WorkstationListActionsEnum.View,
                  onClick: () => onView(workInstruction.worInsId),
                  icon: 'view',
                },
                hasRole('workinstruction:update') && {
                  name: WorkstationListActionsEnum.Review,
                  onClick: () => onEdit(workInstruction.worInsId),
                  icon: 'edit',
                },
                hasRole('workinstruction:create') && {
                  name: ButtonsEnum.Duplicate,
                  onClick: () => onDuplicate(workInstruction.worInsId),
                  icon: 'duplicate',
                },
              ].filter(
                (action) =>
                  action &&
                  (action.icon !== 'edit' ||
                    (action.icon === 'edit' && workInstruction.worInsStatus))
              ) as Actions[]
            }
          />
        ),
        props: { align: 'center' },
      },
    ]);
    return list;
  }, [i18n.language, result, hasRole]);

  const skeleton = useMemo(() => {
    const sxDefault: SxProps<Theme> = {
      height: '3.25rem',
    };
    const list: TableProps['skeleton'] = {
      rows: 2,
      columns: [
        {
          skeletonProps: { width: '100px', height: '1rem' },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '200px', height: '1rem', sx: { marginInline: 'auto' } },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '160px', height: '1rem', sx: { marginInline: 'auto' } },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '160px', height: '1rem', sx: { marginInline: 'auto' } },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '300px', height: '1rem', sx: { marginInline: 'auto' } },
          cellProps: { sx: { ...sxDefault } },
        },
      ],
    };
    return list;
  }, []);

  if (result && result.count === 0 && !worInsProductCode && !worInsDocNumber && !worInsStatus) {
    return (
      <EmptyStateContainer>
        <EmptyState.Title>{t(NoRegisteredEnum.Title)}</EmptyState.Title>
        <EmptyState.Description>
          {t(NoRegisteredEnum.Description)} <strong>{t(NoRegisteredEnum.Button)}</strong>.
        </EmptyState.Description>
        <Button type="button" onClick={onCreate} startIcon={<AddIcon />} variant="contained">
          {t(NoRegisteredEnum.Button)}
        </Button>
      </EmptyStateContainer>
    );
  }

  if (
    result &&
    result.count === 0 &&
    (!!worInsProductCode || !!worInsDocNumber || !!worInsStatus)
  ) {
    return (
      <EmptyStateContainer>
        <NotFoundIcon />
        <EmptyState.Title>{t(NotFoundEnum.Title)}</EmptyState.Title>
        <EmptyState.Description>{t(NotFoundEnum.Description)}</EmptyState.Description>
      </EmptyStateContainer>
    );
  }

  return (
    <Table
      headers={headers}
      data={tableData}
      skeleton={skeleton}
      isLoading={isLoading}
      pagination={
        result && result.data.length > 0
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
  );
}

import { Table, TableProps } from '@/components/UI/Table/secondProduct';
import { WorkstationListHeaderEnum } from '@/features/WorkInstructions/Form/enums/list';
import { useParams } from '@/features/WorkInstructions/hooks/useParams';
import { SxProps } from '@mui/material';
import { Theme } from '@mui/system';
import { useQuery } from '@tanstack/react-query';
import { ChangeEvent, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  EmptyStateContainer,
  // NotFound
} from './styles';
import { GetSecondaryProducts } from '@/services/Workinstructions/get-secondary-products';
import { WorkInstructionWithSecondaryProductsContent } from '@/features/WorkInstructions/types/work-instruction';
import { useRef } from 'react';
export interface WorkInstructionRegistersListProps {
  idWorkInstruction?: any | undefined;
  noMargin?: boolean;
}

export function SecondaryProduct({
  idWorkInstruction,
  noMargin,
}: WorkInstructionRegistersListProps) {
  const idRef = useRef(idWorkInstruction);
  const { t, i18n } = useTranslation();

  const { page, limit, setSearchParams } = useParams();

  const { data: viewSecondaryProducts, isLoading } =
    useQuery<WorkInstructionWithSecondaryProductsContent>({
      queryKey: ['View-Secondary-Products-List', true, idRef.current, page, limit],
      queryFn: () => GetSecondaryProducts({ page: page, limit: limit, id: idRef.current }),
      enabled: true,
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
        children: t(WorkstationListHeaderEnum.SecondProduct),
        props: { align: 'left', sx: { width: '809px', maxWidth: '809px', ...sxDefault } },
      },
    ];
    return list;
  }, [t, i18n.language]);

  const tableData = useMemo(() => {
    if (!viewSecondaryProducts) return [];

    return viewSecondaryProducts?.data?.worInsSecondaryProducts.map((product) => [
      {
        children: `${product.proCode} - ${product.proName}`,
        props: { align: 'left' as const },
      },
    ]);
  }, [viewSecondaryProducts, i18n.language]);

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
      ],
    };
    return list;
  }, []);

  if (viewSecondaryProducts && viewSecondaryProducts?.data?.worInsSecondaryProducts?.length === 0) {
    return (
      <EmptyStateContainer>
        <></>
      </EmptyStateContainer>
    );
  }

  return (
    <Table
      noMargimTop={noMargin}
      headers={headers}
      data={tableData}
      skeleton={skeleton}
      isLoading={isLoading}
      pagination={
        viewSecondaryProducts
          ? {
              rowsPerPageOptions: [10],
              onRowsPerPageChange: handlePerPage,
              count: viewSecondaryProducts.count,
              rowsPerPage: viewSecondaryProducts.limit,
              page: viewSecondaryProducts.page,
              onPageChange: (_, page) => handlePaginate(page),
            }
          : undefined
      }
    />
  );
}

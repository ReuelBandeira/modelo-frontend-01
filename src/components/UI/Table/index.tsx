import { Table as TableBase } from '@/components/Table';
import { TableCellProps } from '@/components/Table/TableCell';

import { Skeleton, SkeletonOwnProps, TablePaginationOwnProps } from '@mui/material';
import { ReactNode } from 'react';

export interface TableProps {
  minWidth?: string;
  noMargimTop?: boolean;
  headers: {
    children: TableCellProps['children'];
    props?: TableCellProps;
  }[];
  data: {
    id?: number;
    children: TableCellProps['children'];
    props?: TableCellProps;
  }[][];
  empty?: ReactNode;
  pagination?: {
    count: TablePaginationOwnProps['count'];
    rowsPerPage: TablePaginationOwnProps['rowsPerPage'];
    page: TablePaginationOwnProps['page'];
    onPageChange: TablePaginationOwnProps['onPageChange'];
    rowsPerPageOptions?: TablePaginationOwnProps['rowsPerPageOptions'];
    onRowsPerPageChange?: TablePaginationOwnProps['onRowsPerPageChange'];
  };
  isLoading?: boolean;
  skeleton?: {
    rows: number;
    columns: {
      skeletonProps?: SkeletonOwnProps;
      cellProps?: TableCellProps;
    }[];
  };
  bgRowTransparent?: boolean;
}

export function Table({
  minWidth,
  noMargimTop,
  headers,
  data,
  empty,
  pagination,
  isLoading,
  skeleton,
  bgRowTransparent
}: TableProps) {
  return (
    <TableBase.Container minWidth={minWidth} noMargimTop={noMargimTop}>
      <TableBase.Content>
        <TableBase.Head>
          <TableBase.Row sx={{ background: bgRowTransparent ? 'transparent !important' : '' }}>
            {headers.map((header, headerIndex) => (
              <TableBase.Cell key={`header-${headerIndex}`} {...header.props} $isHeader={true}>
                {header.children}
              </TableBase.Cell>
            ))}
          </TableBase.Row>
        </TableBase.Head>
        <TableBase.Body>
          {!isLoading &&
            !empty &&
            data.map((row, rowIndex) => (
              <TableBase.Row key={`row-${rowIndex}`}>
                {row.map((cell, cellIndex) => (
                  <TableBase.Cell key={`cell-${rowIndex}-${cell.id ?? cellIndex}`} {...cell.props}>
                    {cell.children}
                  </TableBase.Cell>
                ))}
              </TableBase.Row>
            ))}
          {!isLoading && empty}
          {!!skeleton &&
            isLoading === true &&
            Array.from({ length: skeleton.rows }).map((_, rowIndex) => (
              <TableBase.Row key={`skeleton-row-${rowIndex}`}>
                {skeleton.columns.map((column, columnIndex) => (
                  <TableBase.Cell
                    key={`skeleton-cell-${rowIndex}-${columnIndex}`}
                    {...column.cellProps}
                  >
                    <Skeleton
                      {...column.skeletonProps}
                      animation={column.skeletonProps?.animation ?? 'wave'}
                    />
                  </TableBase.Cell>
                ))}
              </TableBase.Row>
            ))}
        </TableBase.Body>
      </TableBase.Content>
      {isLoading === false && pagination && (
        <TableBase.Pagination
          rowsPerPageOptions={pagination.rowsPerPageOptions}
          onRowsPerPageChange={pagination.onRowsPerPageChange}
          count={pagination.count}
          rowsPerPage={pagination.rowsPerPage}
          page={pagination.page}
          onPageChange={pagination.onPageChange}
        />
      )}
    </TableBase.Container>
  );
}

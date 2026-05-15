import { HTMLAttributes, ReactNode } from 'react';
import styled, { css } from 'styled-components';

interface TableContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  minWidth?: string;
  noMargimTop?: boolean;
}

export const TableMinWidth = css<{ $minWidth?: string }>`
  min-width: ${({ $minWidth }) => $minWidth ?? '45rem'};
`;

export const TableHeader = css`
  height: 3.5rem;
  padding-block: 0px;
  border-bottom: 1px solid ${({ theme }) => theme.palette.table?.title} !important;

  font-weight: 700 !important;
  font-size: 1rem;
  color: ${({ theme }) => theme.palette.common.white};

  &:not(:last-child) {
    border-right: 2px solid ${({ theme }) => theme.palette.table?.titleDivider};
  }

  &:first-child {
    border-top-left-radius: 8px;
  }

  &:last-child {
    border-top-right-radius: 8px;
  }
`;

export const TableHeadBackground = css`
  background-color: ${({ theme }) => theme.palette.table?.title};
  font-size: 1rem;
`;

export const TableHeadRow = css`
  ${TableHeadBackground}

  & th {
    ${TableHeader}
  }
`;

export const TableBodyData = css`
  color: ${({ theme }) => theme.palette.table?.fontActive};
  padding-block: 0;
  border-bottom-width: 0;

  height: 3.25rem;
`;

export const TableBodyBackground = css`
  background-color: 'red';
`;

export const TableBodyRow = css`
  background-color: ${({ theme }) => theme.palette.table?.lightLine};

  &:nth-of-type(even) {
    ${TableBodyBackground}
  }

  &:not(:last-child) td {
    border-bottom: 1px solid ${({ theme }) => theme.palette.table?.dividerTable};
  }

  & td {
    ${TableBodyData}
  }
`;


const PaginationRoot = css`
  font-weight: 500 !important;
  color: ${({ theme }) => theme.palette.table?.fontActive};

  & .Mui-disabled svg path {
    color: #b0b0b0;
  }
`;

const Paper = css`
  box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.16) !important;
`;

export const Container = styled.div<{ $minWidth?: string; $noMargimTop?: boolean }>`
  width: 100%;

  /* background-color: #ffffff; */
  margin-top: ${({$noMargimTop}) => $noMargimTop ? '0px' : '1rem'};

  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1), -1px 0px 4px rgba(0, 0, 0, 0.05), 1px 0px 4px rgba(0, 0, 0, 0.05);

  border-radius: 0 0 8px 8px;

  overflow-x: auto;

  & table {
    ${TableMinWidth}
  }

  & table thead tr {
    ${TableHeadRow}
  }

  & table tbody tr {
    ${TableBodyRow}
  }

  & div.MuiTablePagination-root {
    border-top: 1px solid ${({ theme }) => theme.palette.table?.dividerTable};
    border-radius: 0rem 0rem 0.25rem 0.25rem;
    background: ${({ theme }) => theme.palette.table?.lightLine};
    margin-right: 0;
    padding-right: 0.25rem;

    & * {
      ${PaginationRoot}
    }
  }

  div.MuiPaper-elevation {
    ${Paper}
  }
`;

export function TableContainerSecond({ children, minWidth, noMargimTop, ...rest }: TableContainerProps) {
  return (
    <Container {...rest} $minWidth={minWidth} $noMargimTop={noMargimTop}>
      {children}
    </Container>
  );
}

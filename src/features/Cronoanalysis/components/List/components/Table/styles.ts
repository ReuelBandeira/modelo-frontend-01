import { Container } from '@/components/EmptyState/EmptyStateContainer';
import styled from 'styled-components';

export const TableContainer = styled.div`
  width: 100%;

  background-color: #ffffff;
  margin-top: 1rem;
  margin-bottom: 2rem;

  overflow-x: auto;

  & table {
    min-width: 45rem;
  }

  & table thead tr {
    background-color: #0050dc;
    border-bottom: 2px solid #0050dc;

    & th {
      padding-block: 0.875rem;
      font-weight: 700 !important;
      font-size: 1rem;
      color: #ffffff;

      &:not(:last-child) {
        border-right: 2px solid #1b4da4;
      }

      &:first-child {
        border-top-left-radius: 8px;
      }

      &:last-child {
        border-top-right-radius: 8px;
      }
    }
  }

  & table tbody tr {
    &:nth-of-type(even) {
      background-color: #e7e7e7;
    }

    & td {
      font-weight: 700 !important;
      font-size: 1rem;
      padding-block: 0.5rem;
    }
  }

  & div.MuiTablePagination-root * {
    font-weight: 500 !important;
    line-height: 1.5rem !important;
    color: #454545;
  }

  * {
    font-family: 'Inter', serif !important;
    font-size: 1rem;
  }

  #equipment-option div.MuiPaper-elevation {
    box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.16) !important;
  }
`;

export const EmptyStateContainer = styled(Container)`
  height: calc(100% - 13rem);
  flex-direction: column;
  text-align: center;
  gap: 0.5rem;
`;

export const NotFound = styled.img`
  margin-bottom: 0.5rem;
`;

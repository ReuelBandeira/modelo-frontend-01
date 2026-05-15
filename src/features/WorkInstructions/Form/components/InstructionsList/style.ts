import { Container as ContainerBase } from '@/components/Table/TableContainer';
import styled from 'styled-components';

export const Container = styled(ContainerBase)`
  box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.12);
  & table tbody tr {
    background-color: ${({ theme }) => theme.palette.default.whiteBlack};
    &:nth-of-type(even) {
      background-color: ${({ theme }) => theme.palette.default.whiteBlack};
    }

    &:last-child {
      td:first-child {
        border-bottom-left-radius: 8px;
      }
      td:last-child {
        border-bottom-right-radius: 8px;
      }
    }

    &:not(:last-child) {
      border-bottom: 1px solid ${({ theme }) => theme.palette.default.whiteBlack};
    }

    td {
      &:not(:last-child) {
        border-right: 2px solid ${({ theme }) => theme.palette.default.whiteBlack};
      }
    }
  }
`;

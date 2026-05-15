import styled from 'styled-components';

export const TableContainer = styled.div`
  width: 100%;

  background-color: #ffffff;
  margin-top: 1rem;

  overflow-x: auto;

  & table {
    min-width: 45rem;
  }

  & table thead tr {
    background-color: #0050dc;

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

type StatusColorProps = {
  $isActive: boolean;
};

export const StatusColor = styled.div<StatusColorProps>`
  font-family: 'inter';
  /* width: 90%; */
  max-width: 199px;
  margin-inline: auto;
  border-radius: 20px;
  text-align: center;
  margin: 0 auto;

  background-color: ${({ $isActive }) => ($isActive ? '#5D5D5D' : '#E51E2A')};
  padding-inline: 1rem;
  padding-block: 0.25rem;
  font-weight: 700;

  color: #ffffff;
`;

import { AccordionDetails, AccordionSummary, Box } from '@mui/material';
import styled from 'styled-components';

export const AccWorkInstrSummary = styled(AccordionSummary)`
  min-height: 56px;
  display: flex;
  align-items: center;
  padding: 0px 16px 0px 0px !important;
  border-top: none !important;
  background: ${({ theme }) => theme.palette.card?.lineDrop} !important;
  margin: 0px 0px !important;
  border-radius: 6px !important;
  & .css-1wqf3nl-MuiAccordionSummary-expandIconWrapper {
    margin-right: 1rem;
  }
  &.mui-expanded {
    min-height: 56px !important;
  }
  & .MuiAccordionSummary-content {
    margin: 0px !important;
  }
`;

export const TitleWorkAcronym = styled.span`
  border-top-left-radius: 6px;
  border-bottom-left-radius: 6px;
  width: 71px;
  min-height: 56px;
  font-size: 1.25rem !important;
  background: ${({ theme }) => theme.palette.card?.detailDrop};
  color: ${({ theme }) => theme.palette.common.white};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;

  .Mui-expanded & {
    border-bottom-left-radius: 0px !important;
  }
`;

export const TitleWorkName = styled.span`
  font-weight: 700 !important;
  font-size: 1.25rem !important;
  margin: auto 0px !important;
  margin-left: 1rem !important;
  color: ${({ theme }) => theme.palette.card?.font};

  ${({ theme }) => theme.breakpoints.up('lg')} {
    font-weight: 500 !important;
    font-size: 1.2rem !important;
    margin: auto 0px !important;
    margin-left: 1rem !important;
  }

  ${({ theme }) => theme.breakpoints.up('xl')} {
    font-weight: 700 !important;
    font-size: 1.25rem !important;
    margin: auto 0px !important;
    margin-left: 1rem !important;
  }
`;

export const TitleWorkNameStudy = styled.span`
  font-weight: 700 !important;
  font-size: 1.25rem !important;
  margin: auto 0px !important;

  ${({ theme }) => theme.breakpoints.up('lg')} {
    font-weight: 500 !important;
    font-size: 1.2rem !important;
    margin: auto 0px !important;
  }

  ${({ theme }) => theme.breakpoints.up('xl')} {
    font-weight: 700 !important;
    font-size: 1.25rem !important;
    margin: auto 0px !important;
  }
`;

export const AccWorkInstrDetails = styled(AccordionDetails)`
  display: flex;
  justify-content: flex-end;
  padding: 0 !important;
  margin: 0 2;
  border: none !important;
`;

export const WorkInstrContent = styled(Box)`
  width: 100%;
  background-color: ${({ theme }) => theme.palette.modal?.background};
  padding: 16px;
  /* border-radius: 6px !important; */
  display: flex;
  gap: 4rem;
`;

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 1rem;
`;

export const CardsWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;

  margin-top: 1rem;
`;

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from '@mui/material';
import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const AccWorkInstr = styled(Accordion)`
  border: none !important;
  background: none !important;
  box-shadow: none !important;

  & ::before {
    display: none !important;
  }

  &:first-of-type {
    margin-top: 0 !important;
  }

  & .muiaccordionsummary-root {
    min-height: 48px !important;
  }

  & .muiaccordiondetails-root {
    margin: 0 !important;
  }

  & .css-1lj39kh-MuiAccordionDetails-root {
    padding: 0;
  }
  & .css-1nnke-MuiButtonBase-root-MuiAccordionSummary-root {
    padding: 0;
    border-radius: 0 0.375rem 0.375rem 0;
  }
`;

export const AccWorkInstrSummary = styled(AccordionSummary)`
  min-height: 56px;
  display: flex;
  align-items: center;
  padding: 0;
  border-top: none !important;
  border-radius: 6px;
  background: #e7e7e7 !important;
  & .css-1wqf3nl-MuiAccordionSummary-expandIconWrapper {
    margin-right: 1rem;
  }
  &.mui-expanded {
    min-height: 56px !important;
  }
  & .css-18x5eyn-MuiAccordionSummary-content {
    /* background: #e7e7e7 !important; */
    margin: 0px !important;
  }
`;

export const AccWorkInstrDetails = styled(AccordionDetails)`
  display: flex;
  justify-content: flex-end;
  padding: 0;
  margin: 0 2;
  border: none !important;
`;

export const WorkInstrContent = styled(Box)`
  width: calc(100% - 91px);
  background-color: #f9f9f9;
  padding: 16px;
  margin-right: 20px;

  display: flex;
  gap: 4rem;
`;

export const TitleWorkAcronym = styled(Typography)`
  border-radius: 6px 0px 0px 6px !important;
  width: 71px;
  min-height: 56px;
  background: #0056d2;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
`;

export const TitleWorkName = styled(Typography)`
  font-weight: 700 !important;
  margin: auto 0px !important;
  margin-left: 1rem !important;
`;
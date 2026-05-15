import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
} from '@mui/material';
import { styled } from '@mui/material/styles'; // Importe styled

export const StyledAccordion = styled(Accordion)(() => ({
  boxShadow: 'none',
  borderRadius: '8px !important',
}));

export const StyledAccordionSummary = styled(AccordionSummary)(({ theme }) => ({
  margin: 0,
  marginInline: '8px',
  alignItems: 'flex-start',
  '& .MuiAccordionSummary-content': {
    margin: '0 !important',
    padding: 0,
    flexDirection: 'column',
  },
  padding: theme.spacing(2),
}));

export const StyledAccordionDetails = styled(AccordionDetails)({
  padding: '24px 24px 12px 24px',
  gap: '12px',
});

export const StyledStageBox = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  width: '110px',
  flexShrink: 0,
  borderRadius: 2,
});

export const StyledStatusBox = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'row',
  flexShrink: 0,
  marginLeft: '-15px',
});

export const StatusDot = styled(Box)<{ dotColor: string }>(({ dotColor }) => ({
  width: 8,
  height: 8,
  borderRadius: '50%',
  backgroundColor: dotColor,
  marginRight: '.38rem',
}));

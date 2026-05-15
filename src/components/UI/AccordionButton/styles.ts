import {
  Accordion as AccordionBase,
  AccordionDetails as AccordionDetailsBase,
  AccordionSummary as AccordionSummaryBase,
  Menu as MenuBase,
  styled as styledMUI,
} from '@mui/material';
import styled from 'styled-components';

type AccordionOptionProps = {
  $isOpen: boolean;
};

export const AccordionOption = styled.div<AccordionOptionProps>`
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  line-height: 1.3;
  color: #ffffff;

  height: ${({ $isOpen }) => ($isOpen ? '2.5625rem' : '2.3125rem')};
  max-height: ${({ $isOpen }) => ($isOpen ? '2.5625rem' : '2.3125rem')};
  padding-left: ${({ $isOpen }) => ($isOpen ? '.625rem' : '.5rem')};
  padding-block: ${({ $isOpen }) => ($isOpen ? '.625rem' : '.5rem')};
`;

type AccordionProps = {
  $isOpen: boolean;
  $isOpenMenu: boolean;
  $isActive?: boolean;
};
// mike - alterar cor aqui dos icones
export const Accordion = styledMUI(AccordionBase)<AccordionProps>(
  ({ $isOpen, $isOpenMenu, $isActive }) => ({
    width: $isOpen ? 'calc(23.0625rem - 1rem)' : '4rem',
    boxShadow: 'none',
    backgroundColor: !$isActive
      ? $isOpenMenu
        ? '#0A2A61'
        : '#0050DC'
      : '#0A2A61',
    color: '#FFFFFF',
    '&:hover': {
      backgroundColor: '#1B4DA4',
    },
    '&:focus': {
      backgroundColor: '#0050DC',
    },
    '&.Mui-disabled': {
      backgroundColor: '#E7E7E7',
      color: '#B0B0B0',
    },
    '&.Mui-expanded': {
      backgroundColor: '#0A2A61',
    },
    '&::before': {
      height: '0',
    },
  })
);

export const AccordionDetails = styledMUI(AccordionDetailsBase)({
  padding: '.5rem',
  backgroundColor: '#0A2A61',
  color: '#000000',
});

export const AccordionSummary = styled(AccordionSummaryBase)`
  font-weight: 700 !important;
  height: 1.25rem !important;
  width: 100% !important;
  font-family: 'Inter', sans-serif !important;
  font-size: 1.25rem !important;
  border-bottom: 2px solid #0050dc !important;
  color: #ffffff !important;
  padding: 0.75rem !important;

  & .MuiAccordionSummary-expandIconWrapper {
    color: #ffffff !important;
  }

  & .MuiAccordionSummary-content {
    align-items: center !important;
    gap: 0.375rem !important;
  }

  ${({ theme }) => theme.breakpoints.up('lg')} {
    font-size: 1rem !important;
  }

  ${({ theme }) => theme.breakpoints.up('xl')} {
    font-size: 1.25rem !important;
  }
`;

export const Menu = styledMUI(MenuBase)({
  '& .MuiPaper-root': {
    backgroundColor: '#0A2A61',
    color: '#ffffff',
  },
});

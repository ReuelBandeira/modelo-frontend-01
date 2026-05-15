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

export const AccordionOption = styled('div')<AccordionOptionProps>`
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  line-height: 1.3;
  color: #ffffff;

  height: 34px;
  max-height: 34px;
  padding-left: 8px;
  padding-block: 8px;
  border-radius: 4px;

  &:hover {
    cursor: pointer;
    background-color: ${({ theme }) => theme.palette.menu.optionHover};
  }
`;

export const Accordion = styledMUI(AccordionBase)(({ theme }) => ({
  width: '100%',
  boxShadow: 'none',
  '&.MuiPaper-root': {
    backgroundColor: theme.palette.mode === 'dark' ? 'none' : 'transparent',
  },
  '& .MuiCollapse-root': {
    marginTop: '2px',
  },
  '& .MuiButtonBase-root': {
    paddingInline: '8px',
  },
  borderRadius: '.375rem !important',
}));

export const AccordionDetails = styledMUI(AccordionDetailsBase)(
  ({ theme }) => ({
    padding: '.5rem',
    color: '#000000',

    display: 'flex',
    flexDirection: 'column',
    gap: '.125rem',

    backgroundColor: theme.palette.menu.buttonOptionOpenSelected,
    borderRadius: '.375rem !important',
  })
);

type AccordionSummaryProps = {
  $isCurrent: boolean;
  $isExpanded: boolean;
};

export const AccordionSummary = styledMUI(
  AccordionSummaryBase
)<AccordionSummaryProps>(({ theme, $isExpanded, $isCurrent }) => ({
  overflow: 'hidden',
  transition: 'none',
  height: '2.5rem',
  minHeight: '2.5rem',
  width: '100%',
  whiteSpace: 'nowrap',

  justifyContent: 'flex-start',

  fontSize: '1rem',
  fontFamily: "'Inter', sans-serif",
  fontWeight: 700,

  padding: '.75rem',
  borderRadius: '.375rem !important',
  backgroundColor:
    $isCurrent || $isExpanded
      ? theme.palette.menu.buttonOptionOpenSelected
      : theme.palette.menu.bgButton,
  color: theme.palette.common.white,

  '&:hover': {
    backgroundColor:
      $isCurrent || $isExpanded
        ? theme.palette.menu.buttonOptionOpenSelected
        : theme.palette.menu.buttonHover,
  },
  '&:focus': {
    backgroundColor:
      $isCurrent || $isExpanded
        ? theme.palette.menu.buttonOptionOpenSelected
        : 'none',
  },
  '&:disabled': {
    backgroundColor: theme.palette.grey[100],
    color: theme.palette.grey[300],
  },
  '&.Mui-selected': {
    backgroundColor: theme.palette.buttons.btnSecundaryDefault,
    outline: `1px solid ${theme.palette.primary[300]}`,
  },
  '& .MuiAccordionSummary-expandIconWrapper': {
    color: '#FFFFFF',
  },
  '& .MuiAccordionSummary-content': {
    alignItems: 'center',
    gap: '.5rem',
  },
}));

export const Menu = styledMUI(MenuBase)(({ theme }) => ({
  '& .MuiPaper-root': {
    '--Paper-overlay': 'none !important',
    backgroundColor: theme.palette.menu.buttonOptionOpenSelected,
    color: '#ffffff',
    borderRadius: '4px',

    '& .MuiList-root': {
      padding: '.25rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.125rem',

      '& li': {
        borderRadius: '4px',

        '&:hover': {
          backgroundColor: theme.palette.menu.optionHover,
        },
      },
    },
  },
}));

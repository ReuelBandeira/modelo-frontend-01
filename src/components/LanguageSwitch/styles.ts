import { Select as SelectBase, styled } from '@mui/material';

export const Select = styled(SelectBase)(({ theme }) => ({
  height: '46px',
  borderRadius: '6px',
  transition: 'background-color 0.2s ease-in-out',
  ":has(.MuiSelect-select):has([aria-expanded='true'])": {
    backgroundColor: theme.palette.primary[500],
    '& .MuiSvgIcon-root ': {
      color: theme.palette.common.white,
    },
  },
  ':has(.MuiSelect-select:hover)': {
    backgroundColor: theme.palette.buttons.btnSquareSecundaryHover,
  },
  '& .MuiSelect-select': {
    paddingLeft: '5.45px !important',
    fontWeight: 700,
    color: theme.palette.topBar?.textTerciary,
    "&[aria-expanded='true']": {
      color: theme.palette.common.white,
    },
  },
  border: 'none',
  '.MuiOutlinedInput-notchedOutline': {
    border: 'none',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    border: 'none',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    border: 'none',
  },
  '& .MuiSvgIcon-root ': {
    color: theme.palette.topBar?.textTerciary,
  },
}));

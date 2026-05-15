import {
  Checkbox as CheckboxBase,
  Chip,
  ListItemText as ListItemTextBase,
  styled,
  styled as styledMUI,
  TextField as TextFieldBase,
} from '@mui/material';

export const Checkbox = styled(CheckboxBase)`
  &.MuiCheckbox-root {
    padding: 0px;
    padding-block: 1px;
    padding-right: 8px;
  }

  & .MuiSvgIcon-root {
    font-size: 1.167rem;
    fill: #ffffff;
  }
`;

export const ListItemText = styled(ListItemTextBase)`
  & .MuiTypography-root {
    font-size: 0.75rem;
  }
`;

export const Divider = styled('div')`
  border-bottom: 1px solid #fff;
  width: calc(100% - 1rem);
  margin-inline: 0.5rem;
`;

export const CleanButton = styled('span')`
  font-family: 'Inter', serif;
  font-weight: 400;
  font-size: 0.625rem;
  line-height: 0.8125rem;
  color: #ffffff;
  margin-left: auto;

  user-select: none;

  cursor: pointer;
`;

export const CleanContainer = styled('div')`
  display: flex;
  width: calc(100% - 1rem);
  margin-inline: 0.5rem;
  margin-bottom: 0.125rem;
`;

export const TextField = styled(TextFieldBase, {
  shouldForwardProp: (prop) => !['controlId'].includes(prop as string),
})`
  &:has(.Mui-error) {
    margin-bottom: 0.5rem;
  }

  &:not(:has(.Mui-error)) {
    margin-bottom: 1.6625rem;
  }

  flex-wrap: nowrap;
`;

export const MoreItemsChip = styledMUI(Chip)({
  height: '1.4375rem',
  backgroundColor: '#D1D1D1',
  borderRadius: '4px',
  color: '#ffffff',
  '& .MuiChip-label': {
    paddingInline: '.25rem',
  },
  marginInline: '0.375rem',
});

export const ChipItem = styledMUI(Chip)({
  height: '1.4375rem',
  borderRadius: '4px',
  backgroundColor: '#0050DC',
  color: '#ffffff',
  fontSize: '0.875rem',
  '& .MuiChip-label': {
    padding: '0 0.25rem',
  },
  '& .MuiChip-deleteIcon': {
    display: 'none',
  },
});

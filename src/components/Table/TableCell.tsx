import {
  styled,
  TableCell as TableCellBase,
  TableCellProps as TableCellBaseProps,
} from '@mui/material';

export interface TableCellProps extends TableCellBaseProps {
  bgColor?: 'green' | 'red';
  $isHeader?: boolean;
}

const TableCellStyled = styled(TableCellBase)<TableCellProps>(({ bgColor, theme, $isHeader }) => ({

   [`&.MuiTableCell-head`]: {
    borderBottom: 'none',
    boxShadow: 'none',
  },
  ...(bgColor && {
    backgroundColor: bgColor === 'green' ? '#0BC549' : '#E51E2A',
    borderBottomColor: bgColor === 'green' ? '#0BC549 !important' : '#E51E2A !important',
    '&:not(:last-child)': {
      borderRightColor: bgColor === 'green' ? '#0F5829 !important' : '#F37079 !important',
    },
  }),
  '&.sticky-right': {
    boxShadow: 'inset .13rem 0px 2px -2px rgba(0, 0, 0, 0.1)',
    // boxShadow: 'inset -4px 0 6px -2px red',
    position: 'sticky',
    right: 0,
    zIndex: 1,
    backgroundColor: $isHeader ? theme.palette.table?.title : theme.palette.default.whiteBlack,
    borderLeft: `0.13rem solid ${theme.palette.table?.dividerTable} !important`,
    borderBottom: !$isHeader && `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
  }
}));

export function TableCell({ children, align = 'center', ...rest }: TableCellProps) {
  return (
    <TableCellStyled align={align} {...rest}>
      {children}
    </TableCellStyled>
  );
}

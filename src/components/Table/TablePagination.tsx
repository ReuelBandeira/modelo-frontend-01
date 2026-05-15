import { TablePaginationEnum } from '@/enums/table';
import {
  MenuProps,
  SxProps,
  TablePagination as TablePaginationBase,
  TablePaginationOwnProps,
  Theme,
} from '@mui/material';
import { useTranslation } from 'react-i18next';

const MenuPropsStyles: Partial<MenuProps> = {
  slotProps: {
    paper: {
      sx: {
        backgroundColor: '#FFFFFF',
        color: '#4F4F4F',
        borderRadius: '6px',
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.12)',
        '& .MuiMenuItem-root': {
          padding: '4px 12.5px 4px 12.5px',
          fontWeight: 500,
          textAlign: 'center',
          display: 'block',
        },
        '& .Mui-selected': { color: '#0050DC' },
      },
    },
  },
};

type TablePaginationProps = TablePaginationOwnProps;

export const TablePaginationStyles: SxProps<Theme> = {
  height: '4rem',
  display: 'flex !important',
  justifyContent: 'flex-end',
  alignItems: 'center',
  marginRight: '0.25rem',

  '& .MuiInputBase-root': {
    borderRadius: '8px',
  },

  '& .MuiSelect-select': {
    paddingTop: '0.75rem',
    paddingBottom: '0.75rem',
  },
};

export function TablePagination({ ...rest }: TablePaginationProps) {
  const { t } = useTranslation();
  return (
    <TablePaginationBase
      {...rest}
      component="div"
      sx={TablePaginationStyles}
      labelRowsPerPage={t(TablePaginationEnum.LabelRowsPerPage)}
      labelDisplayedRows={({ from, to, count }) => {
        return `${from} – ${to} ${t(TablePaginationEnum.Of)} ${count}`;
      }}
      slotProps={{ select: { variant: 'outlined', MenuProps: MenuPropsStyles } }}
    />
  );
}

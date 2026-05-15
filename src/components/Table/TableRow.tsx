import { TableRow as TableRowBase, TableRowProps as TableRowBaseProps } from '@mui/material';
import { ReactNode } from 'react';

interface TableRowProps extends TableRowBaseProps {
  children: ReactNode;
}

export function TableRow({ children, ...rest }: TableRowProps) {
  return <TableRowBase {...rest}>{children}</TableRowBase>;
}

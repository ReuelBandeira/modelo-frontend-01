import { TableBody as TableBodyBase, TableBodyProps as TableBodyBaseProps } from '@mui/material';
import { ReactNode } from 'react';

interface TableBodyProps extends TableBodyBaseProps {
  children: ReactNode;
}

export function TableBody({ children, ...rest }: TableBodyProps) {
  return <TableBodyBase {...rest}>{children}</TableBodyBase>;
}

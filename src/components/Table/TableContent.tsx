import { Table as TableBase, TableProps as TableBaseProps } from '@mui/material';
import { ReactNode } from 'react';

interface TableProps extends TableBaseProps {
  children: ReactNode;
}

export function TableContent({ children, ...rest }: TableProps) {
  return <TableBase {...rest}>{children}</TableBase>;
}

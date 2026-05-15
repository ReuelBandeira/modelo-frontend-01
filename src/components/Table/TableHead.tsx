import { TableHead as TableHeadBase, TableHeadProps as TableHeadBaseProps } from '@mui/material';
import { ReactNode } from 'react';

interface TableHeadProps extends TableHeadBaseProps {
  children: ReactNode;
}

export function TableHead({ children, ...rest }: TableHeadProps) {
  return <TableHeadBase {...rest}>{children}</TableHeadBase>;
}

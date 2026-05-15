import { HTMLAttributes, ReactNode } from 'react';
import styled from 'styled-components';

interface HeaderActionsProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const Actions = styled.div``;

export function HeaderActions({ children, ...rest }: HeaderActionsProps) {
  return <Actions {...rest}>{children}</Actions>;
}

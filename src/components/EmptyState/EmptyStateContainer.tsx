import { HTMLAttributes, ReactNode } from 'react';
import styled from 'styled-components';

interface EmptyStateContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const Container = styled.div`
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
`;

export function EmptyStateContainer({ children, ...rest }: EmptyStateContainerProps) {
  return <Container {...rest}>{children}</Container>;
}

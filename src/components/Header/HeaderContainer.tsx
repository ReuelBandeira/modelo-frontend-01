import { HTMLAttributes, ReactNode } from 'react';
import styled from 'styled-components';

interface HeaderContainerProps extends HTMLAttributes<HTMLHeadElement> {
  children: ReactNode;
}

export const Container = styled.header`
  display: flex;

  justify-content: space-between;
  align-items: center;
`;

export function HeaderContainer({ children, ...rest }: HeaderContainerProps) {
  return <Container {...rest}>{children}</Container>;
}

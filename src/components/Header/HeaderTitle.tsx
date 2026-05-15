import { HTMLAttributes, ReactNode } from 'react';
import styled from 'styled-components';

interface HeaderTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

export const Title = styled.h2`
  font:
    700 1.25rem 'Inter',
    serif;
  color: ${({ theme }) => theme.palette.titles.title01};
`;

export function HeaderTitle({ children, ...rest }: HeaderTitleProps) {
  return <Title {...rest}>{children}</Title>;
}

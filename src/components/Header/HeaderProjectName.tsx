import { HTMLAttributes, ReactNode } from 'react';
import styled from 'styled-components';

interface HeaderProjectNameProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

export const Project = styled.h4`
  font:
    700 0.875rem/1.4rem 'Inter',
    serif;
  color: ${({ theme }) => theme.palette.initial?.breadcrumbActive};
`;

export function HeaderProjectName({ children, ...rest }: HeaderProjectNameProps) {
  return <Project {...rest}>{children}</Project>;
}

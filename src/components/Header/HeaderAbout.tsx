import { HTMLAttributes, ReactNode } from 'react';
import styled from 'styled-components';

interface HeaderAboutProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const About = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export function HeaderAbout({ children, ...rest }: HeaderAboutProps) {
  return <About {...rest}>{children}</About>;
}

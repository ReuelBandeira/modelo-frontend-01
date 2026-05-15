import { HTMLAttributes, ReactNode } from 'react';
import styled from 'styled-components';

interface EmptyStateDescriptionProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

export const Description = styled.span`
  font-family: 'Inter', serif;
  line-height: 18.2px;
  font-size: 14px;
  color: ${({ theme }) => theme.palette.initial?.subtitleMid};
  text-align: left;
  align-items: center;
  
  margin-bottom: 2rem;
`;

export function EmptyStateDescription({ children, ...rest }: EmptyStateDescriptionProps) {
  return <Description {...rest}>{children}</Description>;
}

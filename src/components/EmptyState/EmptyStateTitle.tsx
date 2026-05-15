import { HTMLAttributes } from 'react';
import styled from 'styled-components';

interface EmptyStateTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: string;
}

interface EmptyStateTitleCardProps extends HTMLAttributes<HTMLHeadingElement> {
  children: string;
}

export const Title = styled.h2`
  font-family: 'Inter', serif;
  line-height: 3rem;
  font-size: 40px;
  font-weight: 700;
  color: ${({ theme }) => theme.palette.initial?.title02Mid};

  margin-bottom: 0.5rem;
`;

export const TitleCard = styled.h2`
  font-family: 'Inter', serif;
  line-height: 3rem;
  font-size: 30px;
  font-weight: 700;
  color: ${({ theme }) => theme.palette.initial?.title02Mid};

  margin-bottom: 0.5rem;
`;

export function EmptyStateTitle({ children, ...rest }: EmptyStateTitleProps) {
  return <Title {...rest}>{children}</Title>;
}

export function EmptyStateTitleCard({ children, ...rest }: EmptyStateTitleCardProps) {
  return <TitleCard {...rest}>{children}</TitleCard>;
}

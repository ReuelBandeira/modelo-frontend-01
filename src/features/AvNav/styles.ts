import { Container as EmptyStateBase } from '@/components/EmptyState/EmptyStateContainer';
import styled from 'styled-components';

export const Container = styled.div`
  padding-right: 4.5rem;
`;

export const EmptyStateNotFoundContainer = styled(EmptyStateBase)`
  flex-direction: column;
  text-align: center;
  gap: 0.5rem;
  margin-top: 4rem;
`;

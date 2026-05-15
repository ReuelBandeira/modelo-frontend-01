import { EmptyState } from '@/components/EmptyState';
import styled from 'styled-components';

export const EmptyStateContainer = styled(EmptyState.Container)`
  display: flex;
  flex-direction: row;
  justify-content: center;
`;

export const EmptyStateDescription = styled(EmptyState.Description)`
  margin-bottom: 0px;

  display: flex;
  flex-direction: column;
  align-items: baseline;
  justify-content: center;
`;

export const BoldDescription = styled.strong`
  color: #0050dc;
`;

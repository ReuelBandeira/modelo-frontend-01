import { EmptyState } from '@/components/EmptyState';
import styled from 'styled-components';

interface EmptyStateProps {
  $color?: string;
}

export const EmptyStateContainer = styled(EmptyState.Container)`
  display: flex;
  flex-direction: row;
  justify-content: center;
`;

export const EmptyStateDescription = styled(EmptyState.Description)<EmptyStateProps>`
  margin-bottom: 0px;

  display: flex;
  flex-direction: column;
  align-items: baseline;
  justify-content: center;

  color: ${({ $color }) =>
    !!$color ? $color : ''};
`;

export const BoldDescription = styled.strong<EmptyStateProps>`
  color: ${({ theme, $color }) => !!$color ? $color : theme.palette.primary[500]};
`;

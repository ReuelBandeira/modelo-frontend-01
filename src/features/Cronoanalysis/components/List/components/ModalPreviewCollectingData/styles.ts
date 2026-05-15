import { Button } from '@/components/UI';
import styled from 'styled-components';

export const Title = styled.h2`
  font:
    700 1.25rem 'Inter',
    serif;
  color: ${({ theme }) => theme.palette.modal?.font};
  margin: 0px;
`;

export const EditButton = styled(Button)`
  position: absolute !important;
  top: 1.5rem !important;
  right: 1.5rem !important;
`;
import styled from 'styled-components';
import { Button as ButtonBase } from '@/components/UI';

type ButtonTimeProps = {
    $bgColor: string;
    $colorText: string;
}

export const ButtonTime = styled(ButtonBase)<ButtonTimeProps>`
  padding: 0.69rem 1.5rem !important;
  color: ${({ $colorText }) => $colorText} !important;
  background: ${({ $bgColor }) => $bgColor} !important;
  border: none;
  border-radius: 0.5rem !important;

  font-size: 0.875rem !important;
  font-weight: 700 !important;
  cursor: pointer;

  &:disabled {
    background: ${({ theme }) => theme.palette.action.disabledBackground} !important;
    color: ${({ theme }) => theme.palette.action.disabled} !important;
    cursor: not-allowed;
    opacity: 1; 
  }
`;

export const ListItem = styled.h4`
  display: list-item;
  color: ${({ theme }) => theme.palette.card?.font};
  font-weight: 400;
  margin-top: 0.5rem;
`;

export const TypographyFileName = styled.h4`
  text-align: start;
  color: ${({ theme }) => theme.palette.initial?.title02Mid};
  margin-bottom: 0rem;
`;
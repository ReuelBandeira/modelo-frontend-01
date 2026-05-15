import styled from 'styled-components';
import { Button } from '@mui/material';

export const Content = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Form = styled.form`
   display: grid;
  flex-flow: column;
  grid-template-columns: minmax(8.75rem, 16.25rem) 1fr 2.75rem;

  gap: 1.25rem;
  margin-top: 1rem;
`;

export const Footer = styled.div<{ $isVisible: boolean }>`
  display: ${({ $isVisible }) => ($isVisible ? 'flex' : 'none')};
  gap: 12px;
  flex-wrap: wrap;
`;

export const FilterChip = styled.div`
  padding: 6px 12px;
  background: #e3e3e3;
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 8px;

  span {
    font-size: 14px;
    color: #333;
  }

  button {
    border: none;
    background: transparent;
    cursor: pointer;
    font-size: 16px;
    line-height: 1;
    color: #444;
  }
`;

export const ButtonCircle = styled(Button)`
  border-radius: 50% !important;
  width: 48px;
  height: 48px;
  min-width: 48px !important;
  display: flex;
  align-items: center;
  justify-content: center;
`;

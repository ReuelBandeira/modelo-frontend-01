import { Button } from '@/components/UI';
import { Box } from '@mui/material';
import styled from 'styled-components';

export const BoxModal = styled(Box)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 892px;
  max-height: 969px;
  max-height: 969;
  background: ${({ theme }) => theme.palette.modal?.background};
  box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.12);
  border: '2px solid #000';
  padding: 24px;
  border-radius: 8px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

export const Title = styled.h2`
  font:
    700 2rem/2.4rem 'Inter',
    serif;
  color: ${({ theme }) => theme.palette.modal?.font};
  margin: 0px;
`;

export const EditButton = styled(Button)`
  position: absolute !important;
  top: 1.5rem !important;
  right: 1.5rem !important;
`;

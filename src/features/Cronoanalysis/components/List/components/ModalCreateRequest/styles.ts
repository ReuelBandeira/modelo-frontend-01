import { Box, Divider as DividerBase } from '@mui/material';
import styled from 'styled-components';

export const BoxModal = styled(Box)`
  position: absolute;
  top: 50%;
  left: 40%;
  transform: translate(-50%, -50%);
  width: 892px;
  max-height: 969px;
  max-height: 969;
  background: ${({ theme }) => theme.palette.card?.background};
  box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.12);
  border: '2px solid #000';
  padding: 24px;
  border-radius: 8px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Title = styled.h2`
  font:
    700 2rem/2.4rem 'Inter',
    serif;
  color: ${({ theme }) => theme.palette.modal?.font};
  margin: 0px;
`;

export const Divider = styled(DividerBase)`
  background: ${({ theme }) => theme.palette.modal?.line};
`;

export const Container = styled.div`
  min-height: calc(100% - 5rem);
  padding-right: 4.5rem;
  padding-bottom: 1rem;
`;


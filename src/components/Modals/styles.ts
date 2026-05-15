import { Box, Button } from '@mui/material';
import styled from 'styled-components';

export const BoxModal = styled(Box)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 892px;
  max-height: 969px;
  background: ${({ theme }) => theme.palette.modal?.background};
  box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.12);
  border: '2px solid #000';
  padding: 24px;
  border-radius: 1rem;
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

export const TextareaAutosize = styled.textarea`
  box-sizing: border-box;
  font-family: 'IBM Plex Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.5;
  padding: 8px 12px;
  border-radius: 8px;
  color: #1c2025;
  background: #fff;
  border: 1px solid #dae2ed;
  box-shadow: 0 2px 2px #f3f6f9;

  &:hover {
    border-color: #3399ff;
  }

  &:focus {
    border-color: #3399ff;
    box-shadow: 0 0 0 3px #b6daff;
  }

  /* firefox */
  &:focus-visible {
    outline: 0;
  }
`;

export const Div = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;


export const ButtonModal = styled(Button)`
  border-radius: 24px !important;
  font-weight: 700;
  border: 1px solid primary;
  text-transform: capitalize;
  &:focus {
    outline: none;
  }
`;

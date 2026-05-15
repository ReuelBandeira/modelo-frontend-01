import {
  Dialog as DialogBase,
  DialogContent,
  DialogActions,
  Button as ButtonBase,
} from '@mui/material';
import styled from 'styled-components';

export const Dialog = styled(DialogBase)`
  .MuiPaper-root {
    border-radius: 28px;
    box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.12);

    background: #0e1d38;
  }
`;

export const Content = styled(DialogContent)`
  display: flex;
  align-items: center;
  flex-direction: column;

  width: 25.625rem;
  padding: 1.5rem !important;
  gap: 0.5rem;

  background: #0e1d38;
`;

export const Title = styled.h2`
  font:
    700 2rem/2.4rem 'Inter',
    serif;
  color: #ffffff;
  margin: 0px;
  text-align: center;
`;

export const Description = styled.p`
  font:
    400 0.875rem/1.3 'Inter',
    serif;
  color: #ffffff;
  text-align: center;
`;

export const Actions = styled(DialogActions)`
  display: flex;
  flex-direction: column;

  width: 100%;
  gap: 0.5rem;

  margin-top: 0.75rem;

  .MuiButton-root {
    margin: 0;
    border-radius: 24px;
  }

  .MuiButton-outlined {
    border-color: #ffffff;
    color: #ffffff;
  }
`;

export const Button = styled(ButtonBase)`
  font-size: 0.875rem !important;
  font-family: 'Inter', serif !important;
  font-weight: 700 !important;
  letter-spacing: 0.14px !important;

  line-height: normal !important;
  padding: 0.4375rem 1.5rem !important;
`;

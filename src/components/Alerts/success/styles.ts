import { Dialog as DialogBase, DialogContent } from '@mui/material';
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
  gap: 1.25rem;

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

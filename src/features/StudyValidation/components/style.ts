import {
  Box,
  Paper,
  Stack,
} from '@mui/material';
import { styled } from '@mui/system';

export const ContainerBox = styled(Box)(() => ({}));

export const FloatingActions = styled(Box)(({ theme }) => ({
  position: 'sticky',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: '8px',
  bottom: 0,
  right: 2,
  zIndex: 2,
  marginLeft: 'auto',
  marginRight: 0,
  [theme.breakpoints.down('sm')]: {
    bottom: 12,
    right: 12,
  },
}));

export const StyledModalPdf = styled(Box)(() => ({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 1300,
  background: 'rgba(0, 0, 0, 0.4)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

export const ModalContentPdf = styled(Paper)(({ theme }) => ({
  background: theme.palette.background.paper,
  maxWidth: 1000,
  width: '96vw',
  maxHeight: '90vh',
  margin: '0 auto',
  boxShadow: '0 8px 36px rgba(25, 25, 25, 0.13)',
  overflowY: 'auto',
  position: 'relative',
  padding: '32px 32px 80px 32px',
  [theme.breakpoints.down('sm')]: {
    padding: '16px 4px 120px 4px',
    maxWidth: '99vw',
    maxHeight: '98vh',
  },
}));

export const ContentStackPdf = styled(Stack)({
  flexDirection: 'column',
  gap: 32,
  paddingBottom: 48,
});
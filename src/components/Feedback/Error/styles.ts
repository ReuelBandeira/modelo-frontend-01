import { styled } from '@mui/material';

export const Background = styled('div')({
  display: 'flex',
  width: '100%',
  height: '100%',
  justifyContent: 'center',
  alignItems: 'center',

  position: 'relative',
});

export const Container = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.625rem',
  alignItems: 'center',
});

export const ContainerInfo = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  alignItems: 'center',
});

export const Title = styled('h2')(({ theme }) => ({
  color:
    theme.palette.mode === 'dark'
      ? theme.palette.common.white
      : theme.palette.primary[500],
}));

export const Message = styled('span')(({ theme }) => ({
  color:
    theme.palette.mode === 'dark'
      ? theme.palette.common.white
      : theme.palette.grey[900],
  fontSize: '0.875rem',
  lineHeight: 1.3,
}));

import { Box } from '@mui/material';
import { styled } from '@mui/system';
import { ReactNode } from 'react';

export const BoxGroup = styled(Box)({
  display: 'flex',
  gap: '16px',
  zIndex: '10',
  padding: '0x 8px',
  background: 'transparent',
  backdropFilter: 'blur(10px)',
  opacity: '1',
  borderRadius: '12px',
  width: 'fit-content',
  margin: '0 auto 1rem auto',

  '&.MuiBox-root': {
    padding: '0px',
  }
});

type FloatingAreaProps = {
  children: ReactNode;
};

export function FloatingArea({ children }: FloatingAreaProps) {
  return <BoxGroup>{children}</BoxGroup>;
}
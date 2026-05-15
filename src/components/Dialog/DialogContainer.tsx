import { Dialog, DialogProps } from '@mui/material';

interface DialogContainerProps extends DialogProps {}

export function DialogContainer({ children, ...rest }: DialogContainerProps) {
  return <Dialog {...rest}>{children}</Dialog>;
}

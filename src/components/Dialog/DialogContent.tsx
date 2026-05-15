import {
  DialogContent as DialogContentBase,
  DialogContentProps as DialogContentBaseProps,
  styled,
} from '@mui/material';

interface DialogContentProps extends DialogContentBaseProps {}

const Content = styled(DialogContentBase)`
  &.MuiDialogContent-root {
    /* padding-top: 1rem; */
  }
`;

export function DialogContent({ children, ...rest }: DialogContentProps) {
  return <Content {...rest}>{children}</Content>;
}

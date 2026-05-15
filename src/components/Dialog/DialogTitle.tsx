import {
  DialogTitle as DialogTitleBase,
  DialogTitleProps as DialogTitleBaseProps,
} from '@mui/material';

interface DialogTitleProps extends DialogTitleBaseProps {}

export function DialogTitle({ children, ...rest }: DialogTitleProps) {
  return <DialogTitleBase {...rest}>{children}</DialogTitleBase>;
}

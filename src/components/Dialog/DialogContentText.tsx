import {
  DialogContentText as DialogContentTextBase,
  DialogContentTextProps as DialogContentTextBaseProps,
} from '@mui/material';

interface DialogContentTextProps extends DialogContentTextBaseProps {}

export function DialogContentText({ children, ...rest }: DialogContentTextProps) {
  return <DialogContentTextBase {...rest}>{children}</DialogContentTextBase>;
}

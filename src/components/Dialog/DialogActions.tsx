import {
  DialogActions as DialogActionsBase,
  DialogActionsProps as DialogActionsBaseProps,
} from '@mui/material';

interface DialogActionsProps extends DialogActionsBaseProps {}

export function DialogActions({ children, ...rest }: DialogActionsProps) {
  return <DialogActionsBase {...rest}>{children}</DialogActionsBase>;
}

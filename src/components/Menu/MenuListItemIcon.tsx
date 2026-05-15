import {
  ListItemIcon as ListItemIconBase,
  ListItemIconProps as ListItemIconPropsBase,
} from '@mui/material';

interface ListItemIconProps extends ListItemIconPropsBase {}

export function MenuListItemIcon({ children, ...rest }: ListItemIconProps) {
  return <ListItemIconBase {...rest}>{children}</ListItemIconBase>;
}

import { MenuItem as MenuItemBase, MenuItemProps as MenuItemBaseProps } from '@mui/material';

interface MenuItemProps extends MenuItemBaseProps {}

export function MenuItem({ children, ...rest }: MenuItemProps) {
  return <MenuItemBase {...rest}>{children}</MenuItemBase>;
}

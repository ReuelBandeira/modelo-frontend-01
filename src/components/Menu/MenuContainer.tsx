import { ReactElement, ReactNode, useMemo, useState } from 'react';
import styled from 'styled-components';

import MoreVert from '@mui/icons-material/MoreVert';
import { IconButton as IconButtonBase, Menu as MenuBase } from '@mui/material';

export const IconButton = styled(IconButtonBase)<{ disabled?: boolean; selected?: boolean }>`
  ${({ theme, disabled, selected }) => `
    background-color: ${
      selected
        ? theme.palette.primary[700]
        : theme.palette.buttonConfig.btConfigDefault
    } !important;
    box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.16);
    font-size: 1rem !important;
    height: 2rem;
    width: 2rem;
    // opacity: ${disabled ? 0.3 : 1};
    // pointer-events: ${disabled ? 'none' : 'auto'};
  `}
`;

export const MenuRoot = styled(MenuBase)`
  & div.MuiPaper-elevation {
    box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.16);
    background-image: none;
    border-radius: 6px;

    & .MuiList-root{
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 4px;
    }
  }
`;

export const MoreVertIcon = styled(MoreVert)<{ selected?: boolean }>`
  font-size: 1.2rem;
  color: ${({ theme, selected }) =>
    selected
      ? '#fff'
      : theme.palette.buttonConfig.btnConfigDefaultIcon};
`;
interface MenuContainerProps {
  icon?: ReactElement;
  children: ReactNode;
}

export function MenuContainer({ icon, children }: MenuContainerProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openMenuList = useMemo(() => Boolean(anchorEl), [anchorEl]);

  function handleOpenMenuList(event: React.MouseEvent<HTMLElement>) {
    setAnchorEl(event.currentTarget);
  }

  function handleCloseMenuList() {
    setAnchorEl(null);
  }
  return (
    <>
      <IconButton
        onClick={handleOpenMenuList}
        selected={openMenuList}
        aria-label="Abrir menu de opções"
      >
        {icon ?? <MoreVertIcon selected={openMenuList} />}
      </IconButton>

      <MenuRoot
        anchorEl={anchorEl}
        id="equipment-type-option"
        open={openMenuList}
        onClose={handleCloseMenuList}
        onClick={handleCloseMenuList}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { style: { marginTop: '.125rem' } } }}
      >
        {children}
      </MenuRoot>
    </>
  );
}

import { HamburgerMenuIcon } from '@/assets/icons/humburgerIcon';
import { NavButton } from '@/components/NavButton';
import { Button } from '@/components/UI'
import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { HumburgerContainer, Menu, MenuContainer } from './styles';
import { useAuthStore } from '@/store/auth';

export function HamburgerMenu() {
  const location = useLocation();
  const navigate = useNavigate();
  const { hasRole } = useAuthStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openUserMenu = useMemo(() => Boolean(anchorEl), [anchorEl]);

  function handleCloseHamburgerMenu() {
    setAnchorEl(null);
  }

  const handleHumburgerMenuOpen = (event: React.MouseEvent<HTMLElement>): void => {
    if (openUserMenu) {
      setAnchorEl(null);
    } else {
      setAnchorEl(event.currentTarget);
    }
  };

  const navButtons = useMemo(() => {
    return [
      { iconName: 'hubLogo', label: 'common.module.hub', path: '/', permission: 'core:index' },
      {
        iconName: 'commonRegistrations',
        label: 'common.module.commonRegistrations',
        path: '/commonRegistrations',
        permission: 'core:common-registrations',
      },
      {
        iconName: 'pde',
        label: 'common.module.pde',
        path: '/pde',
        permission: 'core:pde',
      },
      {
        iconName: 'productionConfiguration',
        label: 'common.module.configurationControl',
        path: '/configurationControl',
        permission: 'core:configuration-control',
      },
      {
        iconName: 'timeMovements',
        label: 'common.module.timesAndMovements',
        path: '/timeAndMotion',
        permission: 'core:chronoanalysis',
      },
      {
        iconName: 'notifications',
        label: 'common.module.notifications',
        path: '/notifications',
        permission: 'core:notification',
      },
      {
        iconName: 'workInstruction',
        label: 'common.module.workInstruction',
        path: '/workInstruction',
        permission: 'core:work-instruction',
      },
      {
        iconName: 'rework',
        label: 'common.module.rework',
        path: '/rework',
        permission: 'core:rework',
      },
    ];
  }, []);

  function handleNavigate(path: string) {
    navigate(path);
  }

  return (
    <>
      <Button buttonType="square" onClick={handleHumburgerMenuOpen} isActive={openUserMenu}>
        <HumburgerContainer>
          <HamburgerMenuIcon type={openUserMenu ? 'button-active' : 'button-default'} />
        </HumburgerContainer>
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={openUserMenu}
        onClose={handleCloseHamburgerMenu}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { style: { marginTop: '.5rem' } } }}
      >
        <MenuContainer $count={navButtons.length}>
          {navButtons
            .filter((menu) => hasRole(menu.permission))
            .map((btn) => (
              <NavButton
                key={btn.label}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                iconName={btn.iconName as unknown as any}
                label={btn.label}
                path={btn.path}
                onNavigate={handleNavigate}
                current={btn.path === '/'
                  ? location.pathname === btn.path
                  : location.pathname.startsWith(btn.path)}
              />
          ))}
        </MenuContainer>
      </Menu>
    </>
  );
}

import { DarkModeIcon } from '@/assets/icons/darkModeIcon';
import { LightModeIcon } from '@/assets/icons/lightModeIcon';
import { MoonIcon } from '@/assets/icons/moonIcon';
import { UserIcon } from '@/assets/icons/userIcon';
import LanguageSwitch from '@/components/LanguageSwitch';
import {
  AccessibilityAction,
  AccessibilityInfo,
  AccessibilityItem,
  AccessibilityItems,
  AccessibilityText,
  ContentUser,
  Data,
  Divider,
  ExitArea,
  ExitText,
  LogoutIcon,
  Menu,
  MenuContainer,
  Name,
  Switch,
  TranslateIcon,
  UserContainer,
  UserInfoContainer,
  UserInfoText,
  UserName,
} from '@/components/UserMenu/styles';
import { useRemoteTheme } from '@/hooks/useRemoteTheme';
import { useAuthStore } from '@/store/auth';
import { Button, ListItemIcon } from '@mui/material';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

export function UserMenu() {
  const { t } = useTranslation();
  const { theme } = useRemoteTheme();
  const { isDarkMode, toggleTheme } = theme;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openUserMenu = useMemo(() => Boolean(anchorEl), [anchorEl]);
  // const { userStore, toggleUserStore } = useUserStore();
  // const queryClient = useQueryClient();
  const { user, keycloakInstance } = useAuthStore();

  function handleCloseUserMenu() {
    setAnchorEl(null);
  }

  const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>): void => {
    if (openUserMenu) {
      setAnchorEl(null);
    } else {
      setAnchorEl(event.currentTarget);
    }
  };

  const userName = useMemo(() => {
    const nameSplited = user?.name.split(' ');
    if (!nameSplited || nameSplited.length === 0) return 'N/A';

    if (nameSplited.length === 1) return nameSplited[0];
    return nameSplited[0] + ' ' + nameSplited[nameSplited.length - 1];
  }, [user]);

  const userNameButton = useMemo(() => {
    if (!user?.email) return userName;

    const emailUser = user.email.split('@');
    if (emailUser.length === 0) return 'N/A';

    const parts = emailUser[0].split(/([^a-zA-Z0-9])/);
    const capitalized = parts.map((part) => {
      if (/[a-zA-Z]/.test(part)) {
        return part.charAt(0).toUpperCase() + part.slice(1);
      }
      return part;
    });

    return capitalized.join('');
  }, [user, userName]);

  return (
    <>
      <Button
        onClick={handleUserMenuOpen}
        variant="text"
        aria-label="Abrir menu do usuário"
        sx={{ paddingBlock: 0, paddingInline: '0 2px' }}
      >
        <UserContainer>
          <UserIcon />
          <UserInfoContainer>
            <UserName>{userNameButton}</UserName>
            {/* <UserRole>Admin</UserRole> */}
          </UserInfoContainer>
        </UserContainer>
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={openUserMenu}
        onClose={handleCloseUserMenu}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { style: { marginTop: '.625rem' } } }}
      >
        <MenuContainer>
          {/* {user} */}
          <UserInfoText>{t('userInfo.userInfo.info')}</UserInfoText>

          <ContentUser>
            <Name>{userName}</Name>
            <Data>{user?.email ?? 'N/A'}</Data>
            {/* <Data>Engenheiro</Data> */}
          </ContentUser>

          <Divider />

          <UserInfoText>{t('userInfo.userInfo.exhibition')}</UserInfoText>

          <AccessibilityItems>
            <AccessibilityItem>
              <AccessibilityInfo>
                <MoonIcon />
                <AccessibilityText>{t('userInfo.userInfo.theme')}</AccessibilityText>
              </AccessibilityInfo>
              <AccessibilityAction>
                <Switch
                  checked={isDarkMode}
                  onChange={toggleTheme}
                  checkedIcon={<DarkModeIcon />}
                  icon={<LightModeIcon />}
                />
              </AccessibilityAction>
            </AccessibilityItem>

            <AccessibilityItem>
              <AccessibilityInfo>
                <TranslateIcon />
                <AccessibilityText>{t('userInfo.userInfo.language')}</AccessibilityText>
              </AccessibilityInfo>
              <AccessibilityAction>
                <LanguageSwitch />
              </AccessibilityAction>
            </AccessibilityItem>
          </AccessibilityItems>

          <Divider />

          <ExitArea onClick={() => keycloakInstance?.logout()}>
            <ListItemIcon sx={{ minWidth: 30 }}>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            <ExitText>{t('userInfo.userInfo.logout')}</ExitText>
          </ExitArea>

          <Divider />
        </MenuContainer>
      </Menu>
    </>
  );
}

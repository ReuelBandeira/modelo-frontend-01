import LogoutBaseIcon from '@mui/icons-material/Logout';
import TranslateIconBase from '@mui/icons-material/Translate';
import {
  Divider as DividerBase,
  Menu as MenuBase,
  styled,
} from '@mui/material';
import SwitchBase from '@mui/material/Switch';

export const Menu = styled(MenuBase)({
  '& div.MuiPaper-elevation': {
    borderRadius: '8px',
    boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12)',
  },
  '& .MuiList-root': {
    padding: '0',
    minWidth: '14.890625rem',
  },
});

export const UserContainer = styled('div')({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',

  gap: '1.125rem',
});

export const UserInfoContainer = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
});

export const UserName = styled('h4')(({ theme }) => ({
  fontWeight: 700,
  fontSize: '1rem',
  lineHeight: 1.4,
  letterSpacing: 0,
  color: theme.palette.topBar?.textIconsButtons,
}));

export const UserRole = styled('span')(({ theme }) => ({
  fontWeight: 400,
  fontSize: '0.75rem',
  lineHeight: 1.5,
  letterSpacing: 0,
  color: theme.palette.topBar?.textIconsButtons,
}));

export const MenuContainer = styled('div')(({ theme }) => ({
  backgroundColor:
    theme.palette.mode === 'dark' ? '#141414' : theme.palette.common.white,
  display: 'flex',
  flexDirection: 'column',
  padding: '1rem',

  gap: '.75rem',
}));

export const UserInfoText = styled('p')(({ theme }) => ({
  fontWeight: 700,
  fontSize: '.75rem',
  color: theme.palette.topBar?.textIconsButtons,
  lineHeight: 1.3,
}));

export const ContentUser = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  gap: '.25rem',
});

export const Name = styled('p')(({ theme }) => ({
  fontWeight: 700,
  lineHeight: 1.3,
  fontSize: '1rem',
  color: theme.palette.topBar?.textSecundary,
}));

export const Data = styled('p')(({ theme }) => ({
  fontWeight: 400,
  lineHeight: 1.3,
  fontSize: '.75rem',
  color: theme.palette.topBar?.textSecundary,
}));

export const Divider = styled(DividerBase)(({ theme }) => ({
  borderBottomWidth: '.125rem',
  color: theme.palette.grey[100],
}));

export const AccessibilityItems = styled('div')({
  display: 'flex',
  flexDirection: 'column',
});

export const AccessibilityItem = styled('div')({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',

  gap: '.5rem',

  height: '2.875rem',
});

export const AccessibilityInfo = styled('div')({
  display: 'flex',
  flexDirection: 'row',

  gap: '.5rem',
});

export const AccessibilityAction = styled('div')({
  display: 'flex',
  flexDirection: 'row',
});

export const AccessibilityText = styled('h6')(({ theme }) => ({
  fontWeight: 400,
  lineHeight: 1.3,
  fontSize: '1rem',
  // color: theme.colors['top bar']['text-terciary'],
  color: theme.palette.topBar?.textTerciary,
}));

export const ExitText = styled('p')(({ theme }) => ({
  fontSize: '.875rem',
  letterSpacing: '1%',
  lineHeight: 1.3,
  fontWeight: 700,
  // color: theme.colors.buttons['btn-config-default-icon'],
  color: theme.palette.buttons.btOutlineDefault,
}));

export const ExitArea = styled('div')(({ theme }) => ({
  height: '2.5rem',
  width: '100%',
  borderRadius: '8px',

  display: 'flex',
  alignItems: 'center',

  cursor: 'pointer',

  paddingInline: '.5rem',
  '&:hover': {
    // backgroundColor: theme.colors.buttons['btn-square-secundary-hover'],
    backgroundColor: theme.palette.buttons.btnSquareSecundaryHover,
  },
}));

export const LogoutIcon = styled(LogoutBaseIcon)(({ theme }) => ({
  // color: theme.colors.buttons['btn-config-default-icon'],
  color: theme.palette.buttons.btOutlineDefault,
}));

export const TranslateIcon = styled(TranslateIconBase)(({ theme }) => ({
  fontSize: '24px',
  color: theme.palette.topBar?.iconsMenuProfile,
}));

export const Switch = styled(SwitchBase)(({ theme }) => ({
  width: '68px',
  height: '40px',
  padding: '12px 14px',
  '& .MuiSwitch-track': {
    width: '40px',
    height: '18px',
    backgroundColor: theme.palette.primary[100],

    borderRadius: '10px',
  },
  '& .Mui-checked+.MuiSwitch-track': {
    backgroundColor: `${theme.palette.primary[100]} !important`,
    opacity: '1 !important',
  },

  '& .MuiButtonBase-root': {
    padding: '6px',

    '&.Mui-checked': {
      transform: 'translateX(28px) !important',
    },
  },
}));

export const SwitchAvNav = styled(SwitchBase)(({ theme }) => ({
  width: 42,
  height: 26,
  padding: 0,
  display: 'flex',
  alignItems: 'center',

  '& .MuiSwitch-switchBase': {
    padding: 1,
    '&.Mui-checked': {
      transform: 'translateX(16px)',
      color: theme.palette.buttons.btSwitchFill,
      '& + .MuiSwitch-track': {
        backgroundColor: theme.palette.buttons.btSwitchIcon,
        opacity: 1,
      },
    },
  },

  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    width: 24,
    height: 24,
    boxShadow: 'none',
  },

  '& .MuiSwitch-track': {
    borderRadius: 13,
    backgroundColor: theme.palette.buttons.btSwitchFill,
    opacity: 1,
    transition: theme.transitions.create(['background-color'], {
      duration: 200,
    }),
  },
}));


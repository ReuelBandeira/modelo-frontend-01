import {
  AppBar as AppBarBase,
  Box as BoxBase,
  BoxProps as BoxBaseProps,
  Button as ButtonBase,
  Drawer as DrawerBase,
  List as ListBase,
  Typography as TypographyBase,
  TypographyProps as TypographyBaseProps,
} from '@mui/material';

import { styled } from '@mui/material/styles';
import { DefaultTheme } from 'styled-components';

const drawerOpenWidth = '16rem';
const drawerClosedWidth = '3rem';

type BaseProps = {
  $open: boolean;
};

export const Container = styled(BoxBase)`
  width: 100%;
  display: flex;
  height: 100%;
`;

export const AppBar = styled(AppBarBase, {
  shouldForwardProp: (prop) => prop !== '$open',
})<BaseProps>(({ theme, $open }) => ({
  width: `calc(100% - ${$open ? drawerOpenWidth : drawerClosedWidth} + 1.5rem)`,
  height: '3.75rem',
  transition: theme.transitions.create(['margin', 'width'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  borderBottom: `2px solid ${theme.palette.topBar?.divider}`,
  backgroundColor: theme.palette.topBar?.bg,
  boxShadow: 'none',
  backgroundImage: 'none',
}));

export const BoxLogo = styled(BoxBase, {
  shouldForwardProp: (prop) => prop !== '$open',
})<BaseProps>(({ $open }) => ({
  width: $open ? drawerOpenWidth : drawerClosedWidth,
  height: '3.75rem',

  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',

  borderBottom: '2px solid #ffffff',

  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  transition: `width 0.2s ease-in-out,
    height 0.2s ease-in-out`,

  '&:hover': {
    cursor: 'pointer',
  },
}));

export const Drawer = styled(DrawerBase, {
  shouldForwardProp: (prop) => prop !== '$open',
})<BaseProps>(({ theme, $open }) => ({
  width: $open ? drawerOpenWidth : drawerClosedWidth,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: $open ? drawerOpenWidth : drawerClosedWidth,
    boxSizing: 'border-box',
    backgroundColor:
      theme.palette.mode === 'dark'
        ? theme.palette.grey[900]
        : theme.palette.primary[500],
    borderWidth: '0',
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    height: '100%',
    overflow: 'hidden',
    borderTopRightRadius: '24px',
    '&:hover': {
      overflowY: 'auto',
    },
  },
}));

export const List = styled(ListBase)`
  display: flex;
  align-items: center;
  flex-direction: column;
  padding-top: 1.25rem !important;
  padding-inline: 0.25rem;
  gap: 0.5rem;

  height: calc(100% - 3.75rem);
  overflow: auto;
  justify-content: left;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Manual = styled('div')({
  height: '4.75rem',
  borderTop: `1px solid hsla(0, 0.00%, 100.00%, 0.25)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  paddingInline: '0.25rem',
});

type ButtonProps = BaseProps & {
  $current: boolean;
};

export const Button = styled(ButtonBase)<ButtonProps>`
  height: 2.5rem;
  width: 100%;
  min-width: 2.5rem;
  padding: 0 !important;
  overflow: hidden;
  white-space: nowrap;
  animation: unset;

  font-size: 1rem !important;
  line-height: 1.5rem !important;
  font-weight: 700 !important;
  font-family: 'Inter', serif !important;
  border-radius: 6px;

  gap: 0.5rem;
  text-transform: initial !important;
  justify-content: flex-start !important;
  padding-left: 0.5rem !important;
  box-shadow: none !important;
  transition:
    box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
    border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
    color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;

  background-color: ${({ theme, $current }) =>
    $current
      ? theme.colors.menu['button-option-open|selected']
      : theme.colors.menu['bg-button']};

  &:hover {
    transition:
      background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
      box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
      border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
      color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
      background-color: ${({ $current, theme }) =>
      $current
        ? theme.colors.menu['button-option-open|selected']
        : theme.colors.menu['button-hover']};
  }
    &:focus {
    background-color: ${({ $current, theme }) =>
      $current ? theme.colors.menu['button-option-open|selected'] : 'none'};
    outline-width: 0px;
  }
`;

export const ContentWrapper = styled('div')`
  opacity: 1;
  transition: opacity 0.3s ease-in-out;
  width: 100%;

  &.transitioning {
    opacity: 0.8;
  }
`;

interface MainProps extends BoxBaseProps {
  $open: boolean;
  $theme: DefaultTheme;
}

export const Main = styled(BoxBase)<MainProps>(({ $open, $theme }) => ({
  flexGrow: 1,
  paddingLeft: '1.375rem',
  marginTop: '3.75rem',
  width: `calc(100vw - ${$open ? drawerOpenWidth : drawerClosedWidth} - 1.375rem)`,
  marginLeft: `${$open ? `-${drawerOpenWidth}` : `-${drawerClosedWidth}`}`,

  '& > .content-project': {
    paddingTop: '0.9375rem',
    width: 'inherit',
    marginLeft: `${$open ? drawerOpenWidth : drawerClosedWidth}`,
    transition: $theme.transitions.create(['width', 'margin', 'padding'], {
      easing: $theme.transitions.easing.easeIn,
      duration: $theme.transitions.duration.leavingScreen,
    }),
    overflowY: 'auto',
    height: 'calc(100% - 2.75rem)',
    // paddingRight: '4.75rem',
  },
}));

export const Typography = styled(TypographyBase)<TypographyBaseProps>(
  ({ theme }) => ({
    color:
      theme.palette.mode === 'dark'
        ? theme.palette.common.white
        : theme.palette.primary[500],
    fontFamily: "'Inter', serif",
    fontWeight: 700,
    lineHeight: 1.4,
    paddingLeft: '1.5rem',

    display: 'flex',
    alignItems: 'center',
  })
);

export const Footer = styled('footer')<BaseProps>`
  height: 2.75rem;

  display: flex;
  justify-content: center;
  align-items: center;

  color: ${({ theme }) => theme.palette.footer.font};
  font-family: 'Inter', serif;
  font-size: 0.875rem;
  font-style: normal;
  font-weight: 400;
  line-height: 1.25rem;

  border-top: 2px solid ${({ theme }) => theme.palette.footer.divider};

  background-color: ${({ theme }) => theme.palette.footer.background};

  ${({ theme }) =>
    theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    })}

  @media (min-width: 600px) {
    margin-left: ${({ $open }) =>
      $open
        ? `calc(${drawerOpenWidth} - 1.375rem)`
        : `calc(${drawerClosedWidth} - 1.375rem)`};
    padding-right: ${({ $open }) =>
      $open ? `${drawerOpenWidth}` : drawerClosedWidth};
    transition: margin-left padding-right 195ms ease;
  }

  @media (max-width: 1140px) {
    height: auto;
    flex-direction: column;
    gap: 0.25rem;
    text-align: center;

    & > div {
      position: static !important;
    }
  }
`;

export const Divider = styled('div')(({ theme }) => ({
  height: '2.75rem',
  width: '.0625rem',
  borderRight: `1px solid ${theme.palette.grey[100]}`,
  borderRadius: '2px',
}));

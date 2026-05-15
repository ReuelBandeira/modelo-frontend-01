import { ReactNode, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet } from 'react-router-dom';

import { Box, Toolbar, Tooltip, useTheme } from '@mui/material';

import { FooterEnum, HeaderEnum } from '@enums/layout';

import { GlobalNotifications } from '@/components/UI/Notification';

// import { NotificationsIcon } from '@/assets/icons/notificationsIcon';
import { TimesAndMovementsIcon } from '@/assets/modulos/Temposemovimentos';
// import ManualPdf from '@/docs/Manual de usuário - Nexus - Módulo de Tempos e Movimentos.pdf';

import { MaxLogoSvg } from '@/assets/logo/maxLogo';
import { MinLogoSvg } from '@/assets/logo/minLogo';

import { HamburgerMenu } from '@/components/HamburgerMenu';
import { MenuButton, SidebarIcons } from '@/components/UI/MenuButton';
import { UserMenu } from '@/components/UserMenu';
import {
  AppBar,
  BoxLogo,
  Button,
  Container,
  Divider,
  Drawer,
  Footer,
  List,
  Main,
  Manual,
  Typography,
} from './styles';
import { useQuery } from '@tanstack/react-query';
import { GetVersion } from '@/services/get-version';
import { appVersion } from '@/version';
import { ManualIcon } from '@/assets/icons/manualIcon';
import { GetStoragePresignedUrl } from '@/services/AvNav/get-storage';

export type SidebarType = 'simple' | 'accordion';

export interface BaseSidebar {
  title: string;
  iconName: SidebarIcons;
  type: SidebarType;
}

export interface SimpleSidebar extends BaseSidebar {
  type: 'simple';
  path: string;
}

export interface AccordionSidebar extends BaseSidebar {
  type: 'accordion';
  items: {
    path: string;
    icon?: ReactNode;
    title: string;
  }[];
}

export type Sidebar = SimpleSidebar | AccordionSidebar | null;

export function TimesMovementsLayout() {
  const [open, setOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const ManualURL = process.env.VITE_CRONO_MANUAL_URL;

  function handleDrawerToggle() {
    setOpen((state) => !state);
  }

  const menuCategories = useMemo(() => {
    const list: Sidebar[] = [
      {
        title: t('common.sidebar.dashboard.title'),
        iconName: 'dashboard',
        type: 'simple',
        path: '/dashboard',
      },
      {
        title: t('common.sidebar.cronoAnalysis.title'),
        iconName: 'cronoanalysis',
        type: 'accordion',
        items: [
          {
            title: t('common.sidebar.cronoAnalysis.items.cronoAnalysis'),
            path: '/cronoanalysis/list',
          },
          {
            title: t('common.sidebar.cronoAnalysis.items.pending'),
            path: '/cronoanalysis/pendencys',
          },
        ],
      },
      {
        title: t('common.sidebar.avnav.title'),
        iconName: 'avnav',
        type: 'accordion',
        items: [
          {
            title: t('common.sidebar.avnav.items.avnavList'),
            path: '/avnav',
          },
          {
            title: t('common.sidebar.avnav.items.avnavPending'),
            path: '/avnav/pendencys',
          },
        ],
      },
      // {
      //   title: t('common.sidebar.registrations.title'),
      //   iconName: 'registers',
      //   type: 'simple',
      //   path: '/work-instruction',
      // },
      {
        title: t('common.sidebar.reports.title'),
        iconName: 'reports',
        type: 'simple',
        path: '/reports',
      },
    ];

    return list;
  }, [t, i18n.language]);

  const { data: resultVersion, isLoading } = useQuery({
    queryKey: ['Version-One'],
    queryFn: () => GetVersion(),
  });

  async function handleOpenManual() {
    if (!ManualURL) {
      window.alert(t('common.feedbacks.unavailable.title'));
      return;
    }

    const storageResponse = await GetStoragePresignedUrl({
      key: ManualURL,
    });

    window.open(storageResponse?.url, '_blank', 'noopener,noreferrer');
  }

  return (
    <Container>
      <AppBar position="fixed" $open={open}>
        <Toolbar
          sx={{
            minHeight: '3.75rem !important',
            display: 'flex',
            justifyContent: 'space-between',
            paddingRight: '2rem !important',
          }}
        >
          <Typography variant="h4" noWrap component="div">
            <TimesAndMovementsIcon />
            {t(HeaderEnum.Project)}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
            <GlobalNotifications />
            <HamburgerMenu />
            <Divider />
            <UserMenu />
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        data-testid="sidebar"
        data-state={open ? 'open' : 'closed'}
        variant="permanent"
        open={open}
        $open={open}
      >
        <BoxLogo data-testid="sidebar-toggle" onClick={handleDrawerToggle} $open={open}>
          {open ? <MaxLogoSvg /> : <MinLogoSvg />}
        </BoxLogo>
        <List>
          {menuCategories.map((mCategory, index) => {
            return mCategory && <MenuButton key={index} isOpen={open} {...mCategory} />;
          })}
        </List>
        <Manual>
          <Tooltip
            title={open === false ? t('common.sidebar.manual.viewManual') : ''}
            placement="right"
            arrow
          >
            <Button variant="contained" $open={open} $current={false} onClick={handleOpenManual}>
              <ManualIcon />
              {t('common.sidebar.manual.title')}
            </Button>
          </Tooltip>
        </Manual>
      </Drawer>

      <Main component="main" $open={open} $theme={theme}>
        <div className="content-project" ref={scrollRef}>
          <Outlet context={{ scrollRef }} />
        </div>
        <Footer $open={open}>
          {t(FooterEnum.Footer)}
          <Box
            sx={{
              position: 'absolute',
              right: '1rem',
            }}
          >
            <Typography
              component="p"
              sx={{ fontSize: '0.5rem', color: theme.palette.footer.font, padding: '0' }}
            >
              Web Version: v{appVersion} - Api Version:{' '}
              {!isLoading && resultVersion && resultVersion.version}
            </Typography>
          </Box>
        </Footer>
      </Main>
    </Container>
  );
}

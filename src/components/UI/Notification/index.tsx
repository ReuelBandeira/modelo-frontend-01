import { BellIcon } from '@/assets/icons/bell';
import { GlobalNotificationEnum } from '@/enums/global-notifications';
import { ModulesBackendEnum } from '@/enums/modules';
import { useRemoteStore } from '@/hooks/useRemoteStore';
import { Box } from '@mui/material';
import { GlobalNotification } from 'core-frontend/store/notifications';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { alert } from '../../../store/alert';
import { breakIntoParagraphs } from '../../../utils/breakParagraphs';
import { formatDate } from '../../../utils/formatNotificationDate';
import { Button } from '../Button';
import {
  Badget,
  BadgetContainer,
  BadgetText,
  CircleNotification,
  DateContainer,
  Divider,
  EmptyResult,
  Menu,
  NotificationDate,
  NotificationItem,
  NotificationList,
  NotificationMenuContainer,
  NotificationSubtitle,
  NotificationTab,
  NotificationTabs,
  NotificationTitle,
  StyledDescription,
  Title,
} from './styles';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

export function GlobalNotifications() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [tabIndex, setTabIndex] = useState(0);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openNotifications = useMemo(() => Boolean(anchorEl), [anchorEl]);
  const notifications = useRemoteStore((state) => state.notifications);
  const setViewNotification = useRemoteStore((state) => state.setViewNotification);
  const handleChangeTab = (_event: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  function handleOpenNotifications(event: React.MouseEvent<HTMLElement>) {
    setAnchorEl(event.currentTarget);
  }

  function handleCloseNotifications() {
    setAnchorEl(null);
  }

  const { recents, countNew, all } = useMemo(() => {
    return notifications.reduce(
      (previous, current) => {
        if (current.recent) previous['recents'].push(current);
        if (current.new) previous['countNew'].push(current);
        previous['all'].push(current);

        return previous;
      },
      {
        recents: [] as GlobalNotification[],
        countNew: [] as GlobalNotification[],
        all: [] as GlobalNotification[],
      }
    );
  }, [notifications]);

  function handleAccessNotification(url: string) {
    const baseUrl = import.meta.env.VITE_HUB_HOST || '';
    const redirect = url.replace(baseUrl, '');
    navigate(redirect);
    handleCloseNotifications();
  }

  function handleViewNofication(data: GlobalNotification) {
    alert.notification(
      data.title,
      data.description,
      data.moduleId,
      data.attachments,
      handleAccessNotification,
      data.redirectionLink
    );
    setViewNotification(data);
  }

  return (
    <>
      <Button buttonType="square" onClick={handleOpenNotifications} isActive={openNotifications}>
        <BadgetContainer>
          <Badget $hasRecent={!!countNew.length}>
            <BadgetText>{countNew.length > 99 ? '99+' : countNew.length}</BadgetText>
          </Badget>
          <BellIcon type={openNotifications ? 'button-active' : 'button-default'} />
        </BadgetContainer>
      </Button>

      <Menu
        anchorEl={anchorEl}
        id="global-notifications"
        open={openNotifications}
        onClose={handleCloseNotifications}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { style: { marginTop: '.5rem' } } }}
      >
        <NotificationMenuContainer sx={{ width: 320 }}>
          <Title>{t(GlobalNotificationEnum.Title)}</Title>
          <Divider />
          <NotificationList>
            <NotificationTabs value={tabIndex} onChange={handleChangeTab}>
              <NotificationTab label={t(GlobalNotificationEnum.Recent)} value={0} />
              <NotificationTab
                label={`${t(GlobalNotificationEnum.All)} (${notifications.length})`}
                value={1}
              />
            </NotificationTabs>

            <CustomTabPanel value={tabIndex} index={0}>
              {recents.length > 0 ? (
                <>
                  {recents.map((notif, index) => {
                    let Name =
                      ModulesBackendEnum[notif.moduleId as keyof typeof ModulesBackendEnum];
                    if (!Name) Name = 'notifications.modules.default' as never;
                    return (
                      <NotificationItem key={index} onClick={() => handleViewNofication(notif)}>
                        <Box sx={{ width: '100%' }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <NotificationTitle $recent={notif.new}>{notif.title}</NotificationTitle>
                            <DateContainer>
                              {notif.new && <CircleNotification />}
                              <NotificationDate>{formatDate(notif.date)}</NotificationDate>
                            </DateContainer>
                          </Box>
                          <NotificationSubtitle>{t(Name)}</NotificationSubtitle>
                          <StyledDescription
                            dangerouslySetInnerHTML={{
                              __html: `${breakIntoParagraphs(notif.description)[0]} 
                                  ${
                                    breakIntoParagraphs(notif.description).length > 1 ? '...' : ''
                                  }`,
                            }}
                          />
                        </Box>
                      </NotificationItem>
                    );
                  })}
                </>
              ) : (
                <EmptyResult>{t(GlobalNotificationEnum.Empty)}</EmptyResult>
              )}
            </CustomTabPanel>
            <CustomTabPanel value={tabIndex} index={1}>
              {all.length > 0 ? (
                <>
                  {all.map((notif, index) => {
                    let Name =
                      ModulesBackendEnum[notif.moduleId as keyof typeof ModulesBackendEnum];
                    if (!Name) Name = 'notifications.modules.default' as never;
                    return (
                      <NotificationItem key={index} onClick={() => handleViewNofication(notif)}>
                        <Box sx={{ width: '100%' }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <NotificationTitle $recent={notif.new}>{notif.title}</NotificationTitle>
                            <DateContainer>
                              {notif.new && <CircleNotification />}
                              <NotificationDate>{formatDate(notif.date)}</NotificationDate>
                            </DateContainer>
                          </Box>
                          <NotificationSubtitle>{t(Name)}</NotificationSubtitle>
                          <StyledDescription
                            dangerouslySetInnerHTML={{
                              __html: `${breakIntoParagraphs(notif.description)[0]} 
                                  ${
                                    breakIntoParagraphs(notif.description).length > 1 ? '...' : ''
                                  }`,
                            }}
                          />
                        </Box>
                      </NotificationItem>
                    );
                  })}
                </>
              ) : (
                <EmptyResult>{t(GlobalNotificationEnum.Empty)}</EmptyResult>
              )}
            </CustomTabPanel>
          </NotificationList>
        </NotificationMenuContainer>
      </Menu>
    </>
  );
}

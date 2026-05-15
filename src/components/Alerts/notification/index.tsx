import { NotificationAlert as NotificationAlertType } from '@/@types/alert';

import { ModulesBackendEnum } from '@/enums/modules';
import { ModulesIconEnum } from '@/enums/modulesIcons';
import { breakIntoParagraphs } from '@/utils/breakParagraphs';
import { isValidUrlSyntactically } from '@/utils/validateUrl';
import { Tooltip } from '@mui/material';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AccessButton,
  CloseIcon,
  Content,
  Dialog,
  Link,
  LinkGroup,
  Message,
  Module,
  ModuleContainer,
  SubTitle,
} from './styles';

interface ConfirmAlertProps {
  alert: NotificationAlertType;
  onRemove: () => void;
}

export function NotificationAlert({ alert, onRemove }: ConfirmAlertProps) {
  const { t } = useTranslation();

  const handleClose = () => {
    onRemove();
  };

  const IconModule = useMemo(() => {
    let Icon = ModulesIconEnum[alert.moduleId as keyof typeof ModulesIconEnum];

    if (!Icon) Icon = ModulesIconEnum[0];
    return Icon;
  }, [alert.moduleId]);

  const ModuleName = useMemo(() => {
    let Name = ModulesBackendEnum[alert.moduleId as keyof typeof ModulesBackendEnum];

    if (!Name) Name = 'notifications.modules.default' as never;
    return Name;
  }, [alert.moduleId]);

  function handleLink(link: string) {
    window.open(link, '_blank');
  }

  function handleAccessURL(url: string) {
    alert.onAccess(url);
    onRemove();
  }

  return (
    <Dialog open={true} onClose={handleClose}>
      <Content>
        <ModuleContainer>
          <IconModule />
          <Module>{t(ModuleName)}</Module>
        </ModuleContainer>
        <SubTitle>{alert.title}</SubTitle>
        {breakIntoParagraphs(alert.message).map((paragraph, index) => (
          <Message dangerouslySetInnerHTML={{ __html: paragraph }} key={index} />
        ))}

        {alert.attachments.length > 0 && (
          <LinkGroup>
            {alert.attachments.map((attach, index) => (
              <Tooltip title={attach.name}>
                <Link key={index} onClick={() => handleLink(attach.link)}>
                  {attach.name}
                </Link>
              </Tooltip>
            ))}
          </LinkGroup>
        )}
        {typeof alert.redirectionLink === 'string' &&
          isValidUrlSyntactically(alert.redirectionLink) && (
            <AccessButton
              variant="contained"
              onClick={() => handleAccessURL(alert.redirectionLink || '')}
            >
              {t('common.buttons.access')}
            </AccessButton>
          )}
        <CloseIcon onClick={handleClose} />
      </Content>
    </Dialog>
  );
}

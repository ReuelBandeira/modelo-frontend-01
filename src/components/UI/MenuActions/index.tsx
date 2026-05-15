import { useTranslation } from 'react-i18next';

import { Menu } from '@/components/Menu';

import { ActivateIcon } from '@assets/icons/activate';
import { EditIcon } from '@assets/icons/edit';
import { InactivateIcon } from '@assets/icons/inactivate';
import { ViewIcon } from '@assets/icons/view';
import { DuplicateSmallIcon } from '@/assets/icons/duplicateSmall';

export type MenuIconActions = 'view' | 'edit' | 'activate' | 'inactivate' | 'duplicate';

export type Actions = {
  name: string;
  onClick: () => void;
  icon?: MenuIconActions;
};

export interface MenuActionsProps {
  actions: Actions[];
}

export function MenuActions({ actions }: MenuActionsProps) {
  const { t } = useTranslation();

  return (
    <Menu.Container>
      {actions.map(({ name, onClick, icon }) => (
        <Menu.Item onClick={() => onClick()}>
          {icon && (
            <Menu.ListItemIcon>
              {icon === 'view' && <ViewIcon />}
              {icon === 'edit' && <EditIcon />}
              {icon === 'activate' && <ActivateIcon />}
              {icon === 'inactivate' && <InactivateIcon />}
              {icon === 'duplicate' && <DuplicateSmallIcon />}
            </Menu.ListItemIcon>
          )}
          {t(name)}
        </Menu.Item>
      ))}
    </Menu.Container>
  );
}

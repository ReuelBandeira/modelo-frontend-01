import { Menu } from '@/components/Menu';
import { ReactNode } from 'react';

import { TableOptionsEnum } from '@/features/Requests/enums';
import DisableIcon from '@mui/icons-material/BlockOutlined';
import EditIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import VizualizeIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import { useTranslation } from 'react-i18next';

interface RequestActionsProps {
  status: number;
  onPreview?: () => void;
  onEdit?: () => void;
  onCancel?: () => void;
}

export const RequestActions = ({ status, onPreview, onEdit, onCancel }: RequestActionsProps) => {
  const { t } = useTranslation();
  const previewComponent = (
    <Menu.Item key="preview" onClick={onPreview}>
      <Menu.ListItemIcon>
        <VizualizeIcon />
      </Menu.ListItemIcon>
      {t(TableOptionsEnum.Visualize)}
    </Menu.Item>
  );

  const editComponent = (
    <Menu.Item key="edit" onClick={onEdit}>
      <Menu.ListItemIcon>
        <EditIcon />
      </Menu.ListItemIcon>
      {t(TableOptionsEnum.Edit)}
    </Menu.Item>
  );

  const cancelComponent = (
    <Menu.Item key="cancel" onClick={onCancel}>
      <Menu.ListItemIcon>
        <DisableIcon />
      </Menu.ListItemIcon>
      {t(TableOptionsEnum.Cancel)}
    </Menu.Item>
  );

  const ACTIONS_PER_STATUS: Record<number, ReactNode[]> = {
    1: [previewComponent, editComponent, cancelComponent],
    2: [previewComponent, cancelComponent],
    5: [previewComponent],
  };

  const actions = ACTIONS_PER_STATUS[status] || [];

  return actions.length > 0 ? <Menu.Container>{actions}</Menu.Container> : null;
};

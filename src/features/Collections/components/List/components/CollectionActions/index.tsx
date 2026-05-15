import { Menu } from '@/components/Menu';
import { ReactNode } from 'react';

import { EditIcon } from '@/assets/icons/edit';
import VizualizeIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import { useTranslation } from 'react-i18next';
import { ActionsEnum } from '@/features/Cronoanalysis/enums/tables';

interface CollectActionsProps {
  status: number;
  onPreview?: () => void;
  onCollect?: () => void;
  onStudyValidation?: () => void;
}

export const CollectionActions = ({ status, onPreview, onCollect, onStudyValidation }: CollectActionsProps) => {
  const { t } = useTranslation();
  const previewComponent = (
    <Menu.Item key="preview" onClick={onPreview}>
      <Menu.ListItemIcon>
        <VizualizeIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.View)}
    </Menu.Item>
  );

  const editComponent = (
    <Menu.Item key="edit" onClick={onCollect}>
      <Menu.ListItemIcon>
        <EditIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.EditCollection)}
    </Menu.Item>
  );

  const collectComponent = (
    <Menu.Item key="cancel" onClick={onCollect}>
      <Menu.ListItemIcon>
        <EditIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.CollectData)}
    </Menu.Item>
  );

  const studyValidationComponent = (
    <Menu.Item key="study" onClick={onStudyValidation}>
      <Menu.ListItemIcon>
        <EditIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.ValidateStudy)}
    </Menu.Item>
  )

  const ACTIONS_PER_STATUS: Record<number, ReactNode[]> = {
    1: [collectComponent],
    2: [editComponent],
    3: [previewComponent],
    4: [previewComponent],
    6: [studyValidationComponent],
  };

  const actions = ACTIONS_PER_STATUS[status] || [];

  return actions.length > 0 ? <Menu.Container>{actions}</Menu.Container> : null;
};

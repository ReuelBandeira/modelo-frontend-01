import { Menu } from '@/components/Menu';
import { ReactNode } from 'react';

import { EditIcon } from '@/assets/icons/edit';
import { DocIcon } from '@/assets/icons/doc';
import { CheckIcon } from '@/assets/icons/check';
import DisableIcon from '@mui/icons-material/BlockOutlined';
import VizualizeIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import { ActionsEnum } from '@/features/Cronoanalysis/enums/tables';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { GetCollectExists } from '@/features/Cronoanalysis/services/collect-exists';

interface CronoanalysisActionsProps {
  status: number;
  cronId: number;
  onPreview?: () => void;
  onCollect?: () => void;
  onCancel?: () => void;
  onStudyValidation?: () => void;
  onViewStudyValidation?: () => void;
  onPreviewCollectingData?: () => void;
  onPreviewCollectDelay?: () => void;
  onEditRequest?: () => void;
}

export const CronoanalysisActions = ({
  status,
  cronId,
  onCollect,
  onCancel,
  onStudyValidation,
  onViewStudyValidation,
  onPreviewCollectingData,
  onPreviewCollectDelay,
  onEditRequest,
}: CronoanalysisActionsProps) => {
  const { t } = useTranslation();

  const { data: resultCollectExists } = useQuery({
    queryKey: ['CollectExists-One', cronId],
    queryFn: () => GetCollectExists({ id: cronId || 0 }),
    enabled: !!cronId,
  });

  const previewCollectingData = (
    <Menu.Item key="preview" onClick={onPreviewCollectingData}>
      <Menu.ListItemIcon>
        <VizualizeIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.View)}
    </Menu.Item>
  );

  const editRequest = (
    <Menu.Item key="edit" onClick={onEditRequest}>
      <Menu.ListItemIcon>
        <EditIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.EditRequest)}
    </Menu.Item>
  );

  const collectData = (isEdit: boolean, title?: string) => (
    <Menu.Item key="collect" onClick={onCollect}>
      <Menu.ListItemIcon>{isEdit ? <EditIcon /> : <DocIcon />}</Menu.ListItemIcon>
      {title ?? `${t(ActionsEnum.CollectData)}`}
    </Menu.Item>
  );

  const cancelCrono = (
    <Menu.Item key="cancel" onClick={onCancel}>
      <Menu.ListItemIcon>
        <DisableIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.CancelRequest)}
    </Menu.Item>
  );

  const previewStudyValidation = (
    <Menu.Item key="view-study" onClick={onViewStudyValidation}>
      <Menu.ListItemIcon>
        <VizualizeIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.View)}
    </Menu.Item>
  );

  const studyValidation = (
    <Menu.Item key="study" onClick={onStudyValidation}>
      <Menu.ListItemIcon>
        <CheckIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.ValidateStudy)}
    </Menu.Item>
  );

  const previewCollectDelay = (
    <Menu.Item key="view-collect-delay" onClick={onPreviewCollectDelay}>
      <Menu.ListItemIcon>
        <VizualizeIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.View)}
    </Menu.Item>
  );

  const ACTIONS_PER_STATUS: Record<number, ReactNode[]> = {
    1: [previewCollectingData, editRequest, collectData(false), cancelCrono],
    2: [previewCollectingData, collectData(true, `${t(ActionsEnum.EditCollection)}`), cancelCrono],
    3: [previewStudyValidation],
    4: [previewStudyValidation, collectData(false, `${t(ActionsEnum.Recollect)}`)],
    5: [previewCollectingData],
    6: [previewStudyValidation, studyValidation],
    7: [
      resultCollectExists ? previewCollectDelay : previewCollectingData,
      collectData(true, `${t(ActionsEnum.Edit)}`),
    ],
    8: [previewStudyValidation, studyValidation],
  };

  const actions = ACTIONS_PER_STATUS[status] || [];

  return actions.length > 0 ? <Menu.Container>{actions}</Menu.Container> : null;
};

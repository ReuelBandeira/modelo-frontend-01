import { Menu } from '@/components/Menu';
import { ReactNode } from 'react';

import { EditIcon } from '@/assets/icons/edit';
import { DocIcon } from '@/assets/icons/doc';
import { CheckIcon } from '@/assets/icons/check';
import DisableIcon from '@mui/icons-material/BlockOutlined';
import VizualizeIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import { ActionsEnum } from '@/features/Cronoanalysis/enums/tables';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { GetCollectExists } from '@/features/Cronoanalysis/services/collect-exists';
import { useLocation } from 'react-router-dom';
import { useUserStore } from '@/store/user';
import { useAuthStore } from '@/store/auth';
import { useTheme } from '@mui/material';

interface CronoanalysisActionsProps {
  status: number;
  cronId: number;
  cronResponsibleId: number;
  cronOwnerId: number;
  onPreview?: () => void;
  onCollect?: () => void;
  onCancel?: () => void;
  onStudyValidation?: () => void;
  onViewStudyValidation?: () => void;
  onPreviewCollectingData?: () => void;
  onPreviewCollectDelay?: () => void;
  onEditRequest?: () => void;
  onObsolete?: () => void;
  onAvNav?: () => void;
}

export const CronoanalysisActions = ({
  status,
  cronId,
  cronResponsibleId,
  cronOwnerId,
  onCollect,
  onCancel,
  onStudyValidation,
  onViewStudyValidation,
  onPreviewCollectingData,
  onPreviewCollectDelay,
  onEditRequest,
  onObsolete,
  onAvNav,
}: CronoanalysisActionsProps) => {
  const { hasRole } = useAuthStore();
  const { t } = useTranslation();
  const location = useLocation();
  const theme = useTheme();

  const isCronoanalysisScreen = location.pathname.includes('/cronoanalysis/list');
  const { userStore } = useUserStore();

  const { data: resultCollectExists } = useQuery({
    queryKey: ['CollectExists-One', cronId],
    queryFn: () => GetCollectExists({ id: cronId || 0 }),
    enabled: !!cronId,
  });
  // Essa parte precisa da lista de usuarios keycloak para ser alterada (Obs. Pendente do Natã 06/05/25)
  const isResponsible = userStore?.keyUseId === cronResponsibleId;
  const isOwner = userStore?.keyUseId === cronOwnerId;
  
  const previewCollectingData = hasRole('chronoanalysis:view') && (
    <Menu.Item key="preview" onClick={onPreviewCollectingData}>
      <Menu.ListItemIcon>
        <VizualizeIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.View)}
    </Menu.Item>
  );

  const editRequest = hasRole('chronoanalysis:update') && (
    <Menu.Item key="edit" onClick={onEditRequest}>
      <Menu.ListItemIcon>
        <EditIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.EditRequest)}
    </Menu.Item>
  );

  const collectData = (isEdit: boolean, title?: string) =>
    hasRole('chronoanalysis:collection') && (
      <Menu.Item key="collect" onClick={onCollect}>
        <Menu.ListItemIcon>{isEdit ? <EditIcon /> : <DocIcon />}</Menu.ListItemIcon>
        {title ?? `${t(ActionsEnum.CollectData)}`}
      </Menu.Item>
    );

  const cancelCrono = hasRole('chronoanalysis:cancel') && (
    <Menu.Item key="cancel" onClick={onCancel}>
      <Menu.ListItemIcon>
        <DisableIcon style={{ color: theme.palette.table?.fontActive }} />
      </Menu.ListItemIcon>
      {t(ActionsEnum.CancelRequest)}
    </Menu.Item>
  );

  const previewStudyValidation = hasRole('chronoanalysis:view') && (
    <Menu.Item key="view-study" onClick={onViewStudyValidation}>
      <Menu.ListItemIcon>
        <VizualizeIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.View)}
    </Menu.Item>
  );

  const studyValidation = hasRole('chronoanalysis:approve') && (
    <Menu.Item key="study" onClick={onStudyValidation}>
      <Menu.ListItemIcon>
        <CheckIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.ValidateStudy)}
    </Menu.Item>
  );

  const previewCollectDelay = hasRole('chronoanalysis:view') && (
    <Menu.Item key="view-collect-delay" onClick={onPreviewCollectDelay}>
      <Menu.ListItemIcon>
        <VizualizeIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.View)}
    </Menu.Item>
  );

  const previewStudyObsolete = hasRole('chronoanalysis:obsolete') && (
    <Menu.Item key="obsolete-study" onClick={onObsolete}>
      <Menu.ListItemIcon>
        <RemoveCircleOutlineIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.Obsolete)}
    </Menu.Item>
  );

  const analysisAvNav = hasRole('chronoanalysis:approve') && (
    <Menu.Item key="analysis-avnav" onClick={onAvNav}>
      <Menu.ListItemIcon>
        <EditIcon />
      </Menu.ListItemIcon>
      {t(ActionsEnum.AvNav)}
    </Menu.Item>
  );
  
  const ACTIONS_PER_STATUS: Record<number, ReactNode[]> = {
    1: [
      previewCollectingData,
      isOwner && editRequest,
      isResponsible && collectData(false),
      isOwner && cancelCrono,
    ],
    2: [
      previewCollectingData,
      isResponsible && collectData(true, `${t(ActionsEnum.EditCollection)}`),
      isOwner && cancelCrono,
    ],
    3: [previewStudyValidation, isOwner && previewStudyObsolete, analysisAvNav],
    4: [
      previewStudyValidation,
      isResponsible && collectData(false, `${t(ActionsEnum.Recollect)}`),
      isOwner && cancelCrono,
    ],
    5: [previewCollectingData],
    6: [previewStudyValidation, studyValidation, isOwner && cancelCrono],
    7: [
      resultCollectExists ? previewCollectDelay : previewCollectingData,
      isCronoanalysisScreen && isOwner && editRequest,
      isResponsible && collectData(true, `${t(ActionsEnum.EditCollection)}`),
      isOwner && cancelCrono,
    ],
    8: [previewStudyValidation, studyValidation, isOwner && cancelCrono],
    9: [previewStudyValidation],
  };

  const actions = (ACTIONS_PER_STATUS[status] || []).filter(Boolean);

  return actions.length > 0 ? <Menu.Container>{actions}</Menu.Container> : null;
};

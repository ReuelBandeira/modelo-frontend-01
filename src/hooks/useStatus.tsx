import { useTranslation } from 'react-i18next';

export const useStatus = () => {
  const { t } = useTranslation();
  const STATUS_CRONO: Record<number, string> = {
    1: t('common.statusLabel.collectData'),
    2: t('common.statusLabel.inCollection'),
    3: t('common.statusLabel.approved'),
    4: t('common.statusLabel.failed'),
    5: t('common.statusLabel.canceled'),
    6: t('common.statusLabel.awaitingApproval'),
    7: t('common.statusLabel.overdueCollection'),
    8: t('common.statusLabel.overdueValidation'),
    9: t('common.statusLabel.obsolete'),
  } as const;

  return { STATUS_CRONO };
};

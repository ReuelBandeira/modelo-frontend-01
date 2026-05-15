import { Header } from '@/components/UI/Header';
import { ModalTitleEnum } from '@/features/Requests/enums';
import { useTranslation } from 'react-i18next';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';

export function CronoHeader() {
  const { t } = useTranslation();
  const navigate = useSafeNavigate();
  return (
    <Header
      title={ModalTitleEnum.TitleCreate}
      breadcrumbs={[
        { type: 'nav', title: t('requests.modals.title.breadcrumb'), href: '#', onClick: () => navigate(-1) },
        { type: 'current', title: ModalTitleEnum.TitleCreate },
      ]}
    />
  );
}

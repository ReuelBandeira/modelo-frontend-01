import { Header } from '@components/Header';
import { useTranslation } from 'react-i18next';

export function CollectionsHeader({}: any) {
  const { t } = useTranslation();
  return (
    <Header.Container>
      <Header.About>
        <Header.ProjectName>{t('avnav.list.header.name')}</Header.ProjectName>
        <Header.Title>{t('avnav.list.headerPendencys.title')}</Header.Title>
      </Header.About>
    </Header.Container>
  );
}

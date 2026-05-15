import { Header } from '@components/Header';

import { HeaderEnum } from '@/features/Collections/enums/headers';
import { useTranslation } from 'react-i18next';

export function CollectionsHeader() {
  const { t } = useTranslation();
  return (
    <Header.Container>
      <Header.About>
        <Header.ProjectName>{t(HeaderEnum.Project)}</Header.ProjectName>
        <Header.Title>{t(HeaderEnum.Title)}</Header.Title>
      </Header.About>
    </Header.Container>
  );
}

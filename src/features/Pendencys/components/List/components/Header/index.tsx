import { Header } from '@components/Header';

import { HeaderEnum } from '@/features/Cronoanalysis/enums/headers';
import { useTranslation } from 'react-i18next';
import { HeaderPendencysEnum } from '@/features/Pendencys/enums/headers';

export function PendencysHeader() {
  const { t } = useTranslation();
  return (
    <Header.Container>
      <Header.About>
        <Header.ProjectName>{t(HeaderEnum.Project)}</Header.ProjectName>
        <Header.Title>{t(HeaderPendencysEnum.SubTitle)}</Header.Title>
      </Header.About>
    </Header.Container>
  );
}

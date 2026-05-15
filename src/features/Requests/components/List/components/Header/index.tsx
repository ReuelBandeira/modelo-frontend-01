import AddIcon from '@mui/icons-material/Add';

import { Header } from '@components/Header';

import { Button } from '@/features/Requests/components/List/components/Header/styles';
import { HeaderEnum } from '@/features/Requests/enums/headers';
import { useTranslation } from 'react-i18next';

interface RequestsHeaderProps {
  onCreate: () => void;
}

export function RequestsHeader({ onCreate }: RequestsHeaderProps) {
  const { t } = useTranslation();
  return (
    <Header.Container>
      <Header.About>
        <Header.ProjectName>{t(HeaderEnum.Project)}</Header.ProjectName>
        <Header.Title>{t(HeaderEnum.Title)}</Header.Title>
      </Header.About>
      <Header.Actions>
        <Button onClick={onCreate} type="button" startIcon={<AddIcon />} variant="contained">
          {t(HeaderEnum.Button)}
        </Button>
      </Header.Actions>
    </Header.Container>
  );
}

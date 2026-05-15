import { Header } from '@components/Header';
import AddIcon from '@mui/icons-material/Add';

import { HeaderEnum } from '@/features/Cronoanalysis/enums/headers';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/UI';
import { useAuthStore } from '@/store/auth';

interface CronoanalysisHeaderProps {
  onCreate: () => void;
  showButton: boolean;
}

export function CollectionsHeader({ onCreate, showButton }: CronoanalysisHeaderProps) {
  const { hasRole } = useAuthStore();
  const { t } = useTranslation();
  return (
    <Header.Container>
      <Header.About>
        <Header.ProjectName>{t(HeaderEnum.Project)}</Header.ProjectName>
        <Header.Title>{t(HeaderEnum.Title)}</Header.Title>
      </Header.About>
      <Header.Actions>
        {showButton && hasRole('chronoanalysis:create') && (
          <Button onClick={onCreate} type="button" startIcon={<AddIcon />} variant="contained">
            {t(HeaderEnum.Button)}
          </Button>
        )}
      </Header.Actions>
    </Header.Container>
  );
}

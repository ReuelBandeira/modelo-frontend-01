import { FloatingArea } from '@/components/FloatingArea';
import { Button } from '@/components/UI';
import { ButtonsEnum } from '@/features/StudyValidation/enums/headers';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { useTranslation } from 'react-i18next';

export function ViewCollectDelayControll() {
  const { t } = useTranslation();
  const navigate = useSafeNavigate();

  return (
    <FloatingArea>
      <Button buttonType="simple" variant="outlined" onClick={() => navigate(-1)}>
        {t(ButtonsEnum.Closed)}
      </Button>
    </FloatingArea>
  );
}

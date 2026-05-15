import { FloatingArea } from '@/components/FloatingArea';
import { Button } from '@/components/UI';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import { Divider } from '@mui/material';
import ArticleIcon from '@mui/icons-material/Article';
import { useTranslation } from 'react-i18next';
import CheckIcon from '@mui/icons-material/Check';

interface AvnavControlProps {
  onCancel: () => void;
  onNext: () => void;
  onBack: () => void;
  onSave: () => void;
  onSaveDraft?: () => void;
  disableNext?: boolean;
  disableBack?: boolean;
  activeStep: number
}

export const AvnavControl = ({
  onCancel,
  onNext,
  onBack,
  onSave,
  onSaveDraft,
  disableNext = false,
  disableBack = false,
  activeStep
}: AvnavControlProps) => {
  const { t } = useTranslation();
  return (
    <FloatingArea>
      {disableBack ? (
        <Button buttonType="simple" variant="outlined" onClick={onCancel} sx={{ margin: 'auto 0' }}>
          {t('avnav.controls.cancel')}
        </Button>
      ) : (
        <Button
          buttonType="simple"
          variant="outlined"
          onClick={onBack}
          disabled={disableBack}
          sx={{ margin: 'auto 0' }}
          startIcon={<ChevronLeftIcon />}
        >
          {t('avnav.controls.back')}
        </Button>
      )}

      {
        activeStep  === 3 ?
        
        <Button
        buttonType="simple"
        variant="contained"
        onClick={onSave}
        disabled={disableNext}
        sx={{ margin: 'auto 0' }}
        endIcon={<CheckIcon />}
      >
        {t('avnav.controls.finalize')}
      </Button>
        
        : 
        <Button
        buttonType="simple"
        variant="contained"
        onClick={onNext}
        disabled={disableNext}
        sx={{ margin: 'auto 0' }}
      >
        {t('avnav.controls.next')}
      </Button>
      }

    

      <Divider orientation="vertical" variant="middle" flexItem />

      <Button
        buttonType="simple"
        variant="contained"
        disabled={disableNext}
        onClick={onSaveDraft ?? (() => console.log('Salvar rascunho'))}
        sx={{ margin: 'auto 0' }}
        startIcon={<ArticleIcon />}
      >
        {t('avnav.controls.saveDraft')}
      </Button>
    </FloatingArea>
  );
};

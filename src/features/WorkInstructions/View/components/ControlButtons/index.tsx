import { DuplicateIcon } from '@/assets/icons/duplicate';
import { FloatingArea } from '@/components/FloatingArea';
import { Button } from '@/components/UI';
import { ButtonsEnum } from '@/enums';
import { Divider } from '@mui/material';
import { useTranslation } from 'react-i18next';

export interface ControlButtonsProps {
  onClose: () => void;
  onDuplicate: () => void;
}

export function ControlButtonsView({ onClose, onDuplicate }: ControlButtonsProps) {
  const { t } = useTranslation();
  return (
    <FloatingArea>
      <Button sx={{ margin: 'auto 0' }} onClick={onClose} variant="outlined">
        {t(ButtonsEnum.Close)}
      </Button>
      <Divider orientation="vertical" variant="middle" flexItem />
      <Button
        sx={{ margin: 'auto 0' }}
        onClick={onDuplicate}
        type="button"
        startIcon={<DuplicateIcon />}
        variant="contained"
      >
        {t(ButtonsEnum.Duplicate)}
      </Button>
    </FloatingArea>
  );
}

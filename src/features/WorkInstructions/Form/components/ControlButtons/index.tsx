import { BoxGroup } from '@/components/FloatingArea';
import { Button } from '@/components/UI';
import { ButtonsEnum } from '@/enums/button';
import { useTranslation } from 'react-i18next';
import { CreateFormWorkInstructionSchema } from '../../constants/form';
import { useFormContext, useWatch } from 'react-hook-form';

export interface ControlButtonsProps {
  onCancel: () => void;
  onSave: () => void;
  isLoading: boolean;
}

export function ControlButtons({ onCancel, onSave, isLoading }: ControlButtonsProps) {
  const { t } = useTranslation();

  const {
    control,
  } = useFormContext<CreateFormWorkInstructionSchema>();
  const inEdit = useWatch({ control, name: 'inEdit' });

  return (
    <BoxGroup sx={{ padding: '16px 64px' }}>
      <Button onClick={onCancel} variant="outlined" disabled={isLoading}>
        {t(ButtonsEnum.Cancel)}
      </Button>
      <Button variant="contained" type="button" onClick={onSave} disabled={inEdit || isLoading}>
        {t(ButtonsEnum.Save)}
      </Button>
    </BoxGroup>
  );
}

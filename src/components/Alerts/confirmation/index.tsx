import { ConfirmAlert as ConfirmAlertType } from '@/@types/alert';
// import AlertIcon from '@/assets/icons/alert.svg';
import { AlertIcon } from '@/assets/icons/alert';

import { ButtonsEnum } from '@/enums/button';
import { useTranslation } from 'react-i18next';
import { Actions, Button, Content, Description, Dialog, Title } from './styles';

interface ConfirmAlertProps {
  alert: ConfirmAlertType;
  onRemove: () => void;
}

export function ConfirmAlert({ alert, onRemove }: ConfirmAlertProps) {
  const { t } = useTranslation();
  const handleConfirm = () => {
    alert.onConfirm();
    onRemove();
  };

  const handleCancel = () => {
    alert.onCancel();
    onRemove();
  };

  const handleThirdOption = () => {
    if (alert.onThirdOption) alert.onThirdOption();
    onRemove();
  };
  
  return (
    <Dialog
      open={true}
      onClose={(reason) => {
        if (reason === 'backdropClick' || reason === 'escapeKeyDown') {
          if (alert.onThirdOption) {
            alert.onThirdOption();
          }
          onRemove();
          return;
        }
      }}
    >
      <Content>
        {/* <img src={AlertIcon} /> */}
        {alert.confirmImg ? alert.confirmImg : <AlertIcon />}
        <Title>{t(alert.message)}</Title>
        <Description>{alert.description}</Description>

        <Actions>
          <Button
            sx={{ textTransform: 'none' }}
            onClick={handleConfirm}
            variant="contained"
            color="primary"
            fullWidth
          >
            {t(alert.confirmText || ButtonsEnum.Confirm)}
          </Button>
          <Button
            sx={{ textTransform: 'none' }}
            onClick={handleCancel}
            variant={alert.cancelMode === 'primary' ? 'contained' : 'outlined'}
            color={alert.cancelMode === 'primary' ? 'primary' : 'inherit'}
            fullWidth
          >
            {t(alert.cancelText || ButtonsEnum.Deny)}
          </Button>
          {alert.onThirdOption && (
            <Button
              sx={{ textTransform: 'none' }}
              onClick={handleThirdOption}
              variant="outlined"
              color="inherit"
              fullWidth
            >
              {t(alert.thirdOptionText || '')}
            </Button>
          )}
        </Actions>
      </Content>
    </Dialog>
  );
}

import { SuccessAlert as SuccessAlertType } from '@/@types/alert';
import CheckIcon from '@assets/icons/check.svg';
import { useEffect, useRef } from 'react';
import { Content, Dialog, Title } from './styles';

interface SuccessAlertProps {
  alert: SuccessAlertType;
  onRemove: () => void;
}

export function SuccessAlert({ alert, onRemove }: SuccessAlertProps) {
  const timerRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      onRemove();
    }, alert.duration || 3000);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [alert.duration, onRemove]);

  const handleClose = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    onRemove();
  };

  return (
    <Dialog open={true} onClose={handleClose}>
      <Content>
        <img src={CheckIcon} />
        <Title>{alert.message}</Title>
      </Content>
    </Dialog>
  );
}

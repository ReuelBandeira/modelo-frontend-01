import { useAlertStore } from '@/store/alert';
import React from 'react';
import { createPortal } from 'react-dom';
import { ConfirmAlert } from './confirmation';
import { NotificationAlert } from './notification';

export const Alerter: React.FC = () => {
  const { alerts, removeAlert } = useAlertStore();

  if (alerts.length === 0) return null;

  return createPortal(
    <>
      {alerts.map((alert) =>
        alert.type === 'confirm' ? (
          // <SuccessAlert key={alert.id} alert={alert} onRemove={() => removeAlert(alert.id)} />
          <ConfirmAlert key={alert.id} alert={alert} onRemove={() => removeAlert(alert.id)} />
        ) : alert.type === 'notification' ? (
          <NotificationAlert key={alert.id} alert={alert} onRemove={() => removeAlert(alert.id)} />
        ) : null
      )}
    </>,
    document.body
  );
};

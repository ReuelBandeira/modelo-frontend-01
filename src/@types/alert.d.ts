import { AttachmentType } from 'core-frontend/store/notifications';

export type AlertType = 'success' | 'confirm';

export interface BaseAlert {
  id: number;
  message: string;
  type: AlertType;
}

export interface SuccessAlert extends BaseAlert {
  type: 'success';
  duration?: number;
}
// teste
export interface ConfirmAlert extends BaseAlert {
  type: 'confirm';
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  cancelMode?: 'primary';
  onThirdOption?: () => void;
  thirdOptionText?: string;
  confirmImg?: JSX.Element;
}

export interface NotificationAlert extends BaseAlert {
  type: 'notification';
  title: string;
  moduleId: number;
  attachments: AttachmentType[];
  redirectionLink?: string;
  onAccess: (url: string) => void;
}

export type Alert = SuccessAlert | ConfirmAlert | NotificationAlert;

export interface AlertStore {
  alerts: Alert[];
  addAlert: (
    alert:
      | Omit<NotificationAlert, 'id'>
      | Omit<SuccessAlert, 'id'>
      | Omit<ConfirmAlert, 'id'>
  ) => void;
  removeAlert: (id) => void;
}

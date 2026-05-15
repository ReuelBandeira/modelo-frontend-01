import {
  Alert,
  AlertStore,
  ConfirmAlert,
  NotificationAlert,
  SuccessAlert,
} from '@/@types/alert';
import { AttachmentType } from 'core-frontend/store/notifications';
import { create } from 'zustand';

export const useAlertStore = create<AlertStore>((set) => ({
  alerts: [],
  addAlert: (alert) => {
    const id = Date.now();
    const newAlert: Alert = { ...alert, id } as Alert;

    set((state) => ({
      alerts: [...state.alerts, newAlert],
    }));
  },
  removeAlert: (id) => {
    set((state) => ({
      alerts: state.alerts.filter((t) => t.id !== id),
    }));
  },
}));

export const alert = {
  success: (message: string, duration?: number): void => {
    const successAlert: Omit<SuccessAlert, 'id'> = {
      type: 'success',
      message,
      duration,
    };
    useAlertStore.getState().addAlert(successAlert);
  },
  confirm: (
    message: string,
    description: string,
    onConfirm: () => void,
    onCancel: () => void,
    options?: {
      confirmText?: string;
      cancelText?: string;
      cancelMode?: 'primary';
      onThirdOption?: () => void;
      thirdOptionText?: string;
      confirmImg?: JSX.Element;
    }
  ): void => {
    const confirmAlert: Omit<ConfirmAlert, 'id'> = {
      type: 'confirm',
      description,
      message,
      onConfirm,
      onCancel,
      ...options,
    };
    useAlertStore.getState().addAlert(confirmAlert);
  },
  notification: (
    title: string,
    message: string,
    moduleId: number,
    attachments: AttachmentType[],
    onAccess: (url: string) => void,
    redirectionLink?: string
  ): void => {
    const confirmAlert: Omit<NotificationAlert, 'id'> = {
      type: 'notification',
      title,
      message,
      moduleId,
      attachments,
      redirectionLink,
      onAccess,
    };
    useAlertStore.getState().addAlert(confirmAlert);
  },
};

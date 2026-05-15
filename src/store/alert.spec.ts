import { ConfirmAlert, NotificationAlert, SuccessAlert } from '@/@types/alert';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { alert, useAlertStore } from './alert';

describe('useAlertStore', () => {
  beforeEach(() => {
    useAlertStore.setState({ alerts: [] });
  });

  it('deve adicionar um alerta do tipo success corretamente', () => {
    alert.success('Mensagem de sucesso', 4000);

    const alerts = useAlertStore.getState().alerts;
    expect(alerts).toHaveLength(1);

    const successAlert = alerts[0] as SuccessAlert;

    expect(successAlert.type).toBe('success');
    expect(successAlert.message).toBe('Mensagem de sucesso');
    expect(successAlert.duration).toBe(4000);
    expect(typeof successAlert.id).toBe('number');
  });

  it('deve adicionar um alerta do tipo confirm corretamente', () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    const onThirdOption = vi.fn();

    alert.confirm(
      'Tem certeza?',
      'Esta ação não pode ser desfeita.',
      onConfirm,
      onCancel,
      {
        confirmText: 'Sim',
        cancelText: 'Não',
        thirdOptionText: 'Talvez',
        onThirdOption,
      }
    );

    const alerts = useAlertStore.getState().alerts;
    expect(alerts).toHaveLength(1);

    const confirmAlert = alerts[0] as ConfirmAlert;

    expect(confirmAlert.type).toBe('confirm');
    expect(confirmAlert.message).toBe('Tem certeza?');
    expect(confirmAlert.description).toBe('Esta ação não pode ser desfeita.');
    expect(confirmAlert.confirmText).toBe('Sim');
    expect(confirmAlert.cancelText).toBe('Não');
    expect(confirmAlert.thirdOptionText).toBe('Talvez');
    expect(confirmAlert.onConfirm).toBe(onConfirm);
    expect(confirmAlert.onCancel).toBe(onCancel);
    expect(confirmAlert.onThirdOption).toBe(onThirdOption);
    expect(typeof confirmAlert.id).toBe('number');
  });

  it('deve adicionar um alerta do tipo notification corretamente', () => {
    alert.notification('Novo título', 'Subtítulo importante', 1, [], () => {});

    const alerts = useAlertStore.getState().alerts;
    expect(alerts).toHaveLength(1);

    const notificationAlert = alerts[0] as NotificationAlert;

    expect(notificationAlert.type).toBe('notification');
    expect(notificationAlert.title).toBe('Novo título');
    // expect(notificationAlert.subtitle).toBe('Subtítulo importante');
    expect(notificationAlert.message).toBe('Subtítulo importante');
    expect(typeof notificationAlert.id).toBe('number');
  });

  it('deve remover o alerta corretamente pelo id', () => {
    alert.success('Remover esse alerta');
    const alertsBefore = useAlertStore.getState().alerts;
    expect(alertsBefore).toHaveLength(1);

    const idToRemove = alertsBefore[0].id;
    useAlertStore.getState().removeAlert(idToRemove);

    const alertsAfter = useAlertStore.getState().alerts;
    expect(alertsAfter).toHaveLength(0);
  });
});

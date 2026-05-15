import { renderHook, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import type { NotificationState } from 'core-frontend/store/notifications';

const mockUseNotifications = vi.fn((selector: (state: NotificationState) => any) =>
  selector({
    notifications: [],
    setNotification: vi.fn(),
    setViewNotification: vi.fn(),
  })
);

vi.mock('core-frontend/store/notifications', () => ({
  useNotifications: mockUseNotifications,
}));

import { useRemoteStore } from './useRemoteStore';

describe('useRemoteStore', () => {
  it('usa fallback state quando storeHook ainda não está disponível', () => {
    const { result } = renderHook(() => useRemoteStore((state) => state.notifications));

    expect(result.current).toEqual([]);
  });

  it('usa storeHook quando já carregado', async () => {
    const { result } = renderHook(() => useRemoteStore((state) => state.notifications));

    await waitFor(() => {
      expect(result.current).toEqual([]);
    });
  });
});

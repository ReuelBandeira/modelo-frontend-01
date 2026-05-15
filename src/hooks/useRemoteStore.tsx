import { NotificationState } from 'core-frontend/store/notifications'; // Tipagem do host
import { useEffect, useState } from 'react';
import { StoreApi, UseBoundStore } from 'zustand';

type NotificationStoreHook = UseBoundStore<StoreApi<NotificationState>>;

let useNotificationsFromRemote: NotificationStoreHook | null = null;
const importPromise = import('core-frontend/store/notifications')
  .then((module) => {
    const hook = module.useNotifications || module.default?.useNotifications;
    if (!hook) throw new Error('Remote hook not found');
    useNotificationsFromRemote = hook;
    return hook;
  })
  .catch((err) => {
    console.error('Failed to load remote store:', err);
    return null;
  });

export function useRemoteStore<T>(selector: (state: NotificationState) => T): T {
  const [storeHook, setStoreHook] = useState<NotificationStoreHook | null>(
    () => useNotificationsFromRemote
  );

  useEffect(() => {
    if (!storeHook) {
      importPromise.then(setStoreHook);
    }
  }, [storeHook]);

  if (!storeHook) {
    const fallbackState: NotificationState = {
      notifications: [],
      setNotification: () => {},
      setViewNotification: () => {},
    };
    return selector(fallbackState);
  }

  return storeHook(selector);
}

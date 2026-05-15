/* eslint-disable @typescript-eslint/no-explicit-any */
declare module 'core-frontend/ThemeContext' {
  export interface AppContextData {
    toggleTheme: () => void;
    isDarkMode: boolean;
  }

  export const useTheme: () => AppContextData;

  const AppContextModule: {
    useTheme: () => AppContextData;
  };

  export default AppContextModule;
}

declare module 'core-frontend/routes' {
  export const router: any;
}

declare module 'core-frontend/hooks/useSwitchLanguageHook' {
  export function useSwitchLanguage(): {
    switchAllLanguages: (languageCode: string) => any;
  };
}

declare module 'core-frontend/store/notifications' {
  import { StoreApi, UseBoundStore } from 'zustand';

  export type AttachmentType = {
    name: string;
    link: string;
  };

  export interface GlobalNotification {
    id: number;
    recent: boolean;
    new: boolean;
    title: string;
    moduleId: number;
    date: string;
    description: string;
    attachments: AttachmentType[];
    redirectionLink?: string;
  }

  export interface GlobalNotificationSignalR {
    title: string;
    body: string;
    module: { modId: number; modName: string };
    sentDate: string;
    emails: string[];
  }

  export interface NotificationState {
    notifications: GlobalNotification[];
    setNotification: (data: GlobalNotification) => void;
    setViewNotification: (data: GlobalNotification) => void;
  }

  export const useNotifications: UseBoundStore<StoreApi<NotificationState>>;
}

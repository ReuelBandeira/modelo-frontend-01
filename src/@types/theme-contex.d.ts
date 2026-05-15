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
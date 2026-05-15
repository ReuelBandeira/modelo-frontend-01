import './App.css';

import { QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';

import { Alerter } from './components/Alerts';
import { queryClient } from './lib/react-query';

import { CircularProgress, CssBaseline, Typography } from '@mui/material';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { CronoanalysisRoutes } from './routes';
import { createThemeMode } from './styles/theme';

import KeycloakProvider from '@/context/KeycloakContext';
import { useRemoteTheme } from '@/hooks/useRemoteTheme';
import { useEffect } from 'react';
import { I18nextProvider, useTranslation } from 'react-i18next';
import { LoadingProvider, useLoading } from './context/LoadingContext';
import { GetResponsibleMe } from './features/Responsibles/services/get-responsible-me';
import timesAndMovementsInstance from './i18n';
import { configureLoading } from './lib/axios';
import { useAuthStore } from './store/auth';
import { useUserStore } from './store/user';
import './styles/fonts.css';
import { GlobalStyle } from './styles/globalStyles';
import { useTheme } from '@mui/material';

const GlobalLoader = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { loading } = useLoading();
  if (!loading) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
      }}
    >
      <CircularProgress
        color="primary"
        size={80}
        thickness={4}
        sx={{
          '& .MuiCircularProgress-circle': {
            strokeLinecap: 'round',
          },
        }}
      />
      <Typography variant="h6" style={{ marginTop: '1rem', color: '#0050DC' }}>
        {t('common.feedbacks.loading')}
      </Typography>
    </div>
  );
};

function AppContent() {
  const { setLoading } = useLoading();
  const { user } = useAuthStore();
  // const { toggleUserStore, userStore } = useUserStore.getState();
  const userStore = useUserStore((state) => state.userStore);
  const toggleUserStore = useUserStore((state) => state.toggleUserStore);

  useEffect(() => {
    if (userStore === null && user) {
      // console.log('buscou');
      (async () => {
        const response = await GetResponsibleMe({
          keyUsePreferredUsername: user.preferred_username,
        });
        // console.log(response);
        if (response) toggleUserStore(response);
      })();
    }
  }, [user]);

  useEffect(() => {
    configureLoading(setLoading);
  }, [setLoading]);

  return (
    <>
      <GlobalLoader />
    </>
  );
}

function App() {
  const { theme: useThemeContext } = useRemoteTheme();
  const { isDarkMode } = useThemeContext;

  return (
    <I18nextProvider i18n={timesAndMovementsInstance}>
      <KeycloakProvider>
        <QueryClientProvider client={queryClient}>
          <MuiThemeProvider theme={createThemeMode(isDarkMode ? 'dark' : 'light')}>
            <StyledThemeProvider theme={createThemeMode(isDarkMode ? 'dark' : 'light')}>
              <CronoanalysisRoutes />
              <GlobalStyle />
              <CssBaseline />
              <Alerter />
              <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                closeOnClick={false}
                closeButton={false}
                pauseOnHover={false}
                draggable={true}
                theme="light"
              />
              <LoadingProvider>
                <AppContent />
              </LoadingProvider>
            </StyledThemeProvider>
          </MuiThemeProvider>
        </QueryClientProvider>
      </KeycloakProvider>
    </I18nextProvider>
  );
}

export default App;

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';

const isStandalone = window.location.port === process.env.VITE_CRONO_PORT;
const HUB_HOST = process.env.VITE_HUB_HOST;

if (!isStandalone && HUB_HOST) window.location.href = `${HUB_HOST}/timeAndMotion`;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
);
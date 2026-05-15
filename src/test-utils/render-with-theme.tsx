import { render } from '@testing-library/react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { ReactNode } from 'react';
import { createThemeMode } from '@/styles/theme';

export const renderWithTheme = (component: ReactNode, mode: 'light' | 'dark' = 'light') => {
  const theme = createThemeMode(mode);
  return render(
    <MuiThemeProvider theme={theme}>
      <StyledThemeProvider theme={theme}>{component}</StyledThemeProvider>
    </MuiThemeProvider>
  );
};

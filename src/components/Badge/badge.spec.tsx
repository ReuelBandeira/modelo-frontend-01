import { render, screen } from '@testing-library/react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { Badge } from './index';
import { themeOptions } from '../../test-utils/mocks/themeMock';

describe('Badge Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it('deve renderizar o texto correto e aplicar a cor de fundo recebida', () => {
    const testText = 'Em andamento';
    const testColorHex = '#0050DC';

    render(<Badge color={testColorHex} text={testText} />, { wrapper: TestWrapper });

    const badgeElement = screen.getByText(testText);
    expect(badgeElement).toBeInTheDocument();

    const styles = window.getComputedStyle(badgeElement);

    expect(styles.backgroundColor).toBe('#0050DC');
  });

  it('deve funcionar com uma cor e texto diferentes', () => {
    const testText = 'Finalizado';
    const testColorHex = '#0BC549';

    render(<Badge color={testColorHex} text={testText} />, { wrapper: TestWrapper });

    const badgeElement = screen.getByText(testText);
    expect(badgeElement).toBeInTheDocument();

    const styles = window.getComputedStyle(badgeElement);
    expect(styles.backgroundColor).toBe('#0BC549');
  });
});
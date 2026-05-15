import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import GenericSwitch from './GenericSwitches';
import { themeOptions } from '../../test-utils/mocks/themeMock';

describe('GenericSwitch Component', () => {
  const baseTheme = createTheme(themeOptions);
  const testTheme = {
    ...baseTheme,
    applyStyles: (mode: string, styles: any) => {
      if (baseTheme.palette.mode === mode) return styles;
      return {};
    },
  };

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    // @ts-ignore
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it('deve renderizar no estado "desligado" (unchecked) quando a prop checked for false', () => {
    render(<GenericSwitch checked={false} onChange={vi.fn()} />, { wrapper: TestWrapper });

    const switchElement = screen.getByRole('checkbox');

    expect(switchElement).not.toBeChecked();
  });

  it('deve renderizar no estado "ligado" (checked) quando a prop checked for true', () => {
    render(<GenericSwitch checked={true} onChange={vi.fn()} />, { wrapper: TestWrapper });

    const switchElement = screen.getByRole('checkbox');

    expect(switchElement).toBeChecked();
  });

  it('deve chamar a função onChange quando for clicado', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<GenericSwitch checked={false} onChange={handleChange} />, { wrapper: TestWrapper });

    const switchElement = screen.getByRole('checkbox');
    await user.click(switchElement);

    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});

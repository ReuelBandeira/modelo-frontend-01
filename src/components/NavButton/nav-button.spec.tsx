import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { NavButton } from './index';
import { themeOptions } from '../../test-utils/mocks/themeMock';

vi.mock('@/assets/modulos/Temposemovimentos.svg', () => ({ default: 'timeMovements.svg' }));
vi.mock('@/assets/modulos/commonRegistration', () => ({
  CommonRegistrationIcon: () => <img src="commonRegistrations.svg" alt="commonRegistrations" />,
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe('NavButton Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it('deve renderizar o ícone e o label corretamente', () => {
    const props = {
      iconName: 'timeMovements' as const,
      label: 'module.timesAndMovements',
      path: '/cronoanalysis',
      current: false,
      onNavigate: vi.fn(),
    };

    render(<NavButton {...props} />, { wrapper: TestWrapper });

    expect(screen.getByText(props.label)).toBeInTheDocument();

    const iconImage = screen.getByRole('img', { name: props.iconName });
    expect(iconImage).toBeInTheDocument();
    expect(iconImage).toHaveAttribute('src', 'timeMovements.svg');
  });

  it('deve chamar a função onNavigate com o path correto ao ser clicado', async () => {
    const user = userEvent.setup();
    const handleNavigate = vi.fn();
    const props = {
      iconName: 'commonRegistrations' as const,
      label: 'module.commonRegistrations',
      path: '/registrations',
      current: false,
      onNavigate: handleNavigate,
    };
    render(<NavButton {...props} />, { wrapper: TestWrapper });

    const buttonElement = screen.getByText(props.label);
    await user.click(buttonElement);

    expect(handleNavigate).toHaveBeenCalledTimes(1);

    expect(handleNavigate).toHaveBeenCalledWith(props.path);
  });
});

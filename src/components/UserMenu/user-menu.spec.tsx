import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { UserMenu } from './index';
import { themeOptions } from '../../test-utils/mocks/themeMock';
import { useAuthStore, UserInfo } from '@/store/auth';

vi.mock('@/store/auth');

const mockToggleTheme = vi.fn();
vi.mock('@/hooks/useRemoteTheme', () => ({
  useRemoteTheme: () => ({
    theme: { isDarkMode: false, toggleTheme: mockToggleTheme },
  }),
}));

vi.mock('@/components/LanguageSwitch', () => ({
  default: () => <div data-testid="language-switch-mock" />,
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock('@/assets/icons/darkModeIcon', () => ({ DarkModeIcon: () => 'DM' }));
vi.mock('@/assets/icons/lightModeIcon', () => ({ LightModeIcon: () => 'LM' }));

describe('UserMenu Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  const mockLogout = vi.fn();
  const mockUser: UserInfo = {
    name: 'Elian Batista Silva',
    email: 'elian.batista@example.com',
    sub: '123',
    preferred_username: 'elian.batista',
    given_name: 'Elian',
    family_name: 'Silva',
    email_verified: true,
    realm_access: { roles: [] },
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuthStore).mockReturnValue({
      user: mockUser,
      keycloakInstance: { logout: mockLogout },
    } as any);
  });

  it('deve renderizar o nome de usuário formatado e abrir o menu ao clicar', async () => {
    const user = userEvent.setup();
    render(<UserMenu />, { wrapper: TestWrapper });

    const userButton = screen.getByRole('button', { name: /abrir menu do usuário/i });
    expect(userButton).toHaveTextContent('Elian.Batista');

    expect(screen.queryByText('userInfo.userInfo.info')).toBeNull();

    await user.click(userButton);

    expect(await screen.findByText('userInfo.userInfo.info')).toBeInTheDocument();
    expect(screen.getByText('Elian Silva')).toBeInTheDocument();
    expect(screen.getByText(mockUser.email)).toBeInTheDocument();
    expect(screen.getByTestId('language-switch-mock')).toBeInTheDocument();
  });

  it('deve chamar a função toggleTheme ao clicar no switch de tema', async () => {
    const user = userEvent.setup();
    render(<UserMenu />, { wrapper: TestWrapper });

    const userButton = screen.getByRole('button', { name: /abrir menu do usuário/i });
    await user.click(userButton);

    const themeSwitch = await screen.findByRole('checkbox');
    await user.click(themeSwitch);

    expect(mockToggleTheme).toHaveBeenCalledTimes(1);
  });

  it('deve chamar a função de logout ao clicar no botão de sair', async () => {
    const user = userEvent.setup();
    render(<UserMenu />, { wrapper: TestWrapper });

    const userButton = screen.getByRole('button', { name: /abrir menu do usuário/i });
    await user.click(userButton);

    const logoutButton = await screen.findByText('userInfo.userInfo.logout');
    await user.click(logoutButton);

    expect(mockLogout).toHaveBeenCalledTimes(1);
  });
});

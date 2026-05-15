import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { HamburgerMenu } from './index';
import { themeOptions } from '../../test-utils/mocks/themeMock';
import { useAuthStore } from '@/store/auth';

vi.mock('@/components/NavButton', () => ({
  NavButton: (props: { label: string; onNavigate: (path: string) => void; path: string }) => (
    <button onClick={() => props.onNavigate(props.path)}>{props.label}</button>
  ),
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async (importActual) => {
  const actual = await importActual<typeof import('react-router-dom')>();
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock('@/store/auth');

describe('HamburgerMenu Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter initialEntries={['/']}>
      <MuiThemeProvider theme={testTheme}>
        <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
      </MuiThemeProvider>
    </MemoryRouter>
  );

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve renderizar apenas os botões para os quais o usuário tem permissão', async () => {
    const user = userEvent.setup();
    const userPermissions = ['core:index', 'core:chronoanalysis'];
    vi.mocked(useAuthStore).mockReturnValue({
      hasRole: (role: string) => userPermissions.includes(role),
    } as any);

    render(<HamburgerMenu />, { wrapper: TestWrapper });

    const menuTrigger = screen.getByRole('button');
    await user.click(menuTrigger);

    expect(await screen.findByText('common.module.hub')).toBeInTheDocument();
    expect(screen.getByText('common.module.timesAndMovements')).toBeInTheDocument();

    expect(screen.queryByText('common.module.commonRegistrations')).toBeNull();
    expect(screen.queryByText('common.module.notifications')).toBeNull();
  });

  it('deve chamar a navegação com o caminho correto ao clicar em um botão do menu', async () => {
    const user = userEvent.setup();
    vi.mocked(useAuthStore).mockReturnValue({
      hasRole: () => true,
    } as any);

    render(<HamburgerMenu />, { wrapper: TestWrapper });

    const menuTrigger = screen.getByRole('button');
    await user.click(menuTrigger);

    const timesAndMovementsButton = await screen.findByText('common.module.timesAndMovements');
    await user.click(timesAndMovementsButton);

    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith('/timeAndMotion');
  });

  it('deve abrir e fechar o menu ao clicar no botão do hamburger', async () => {
    const user = userEvent.setup();
    vi.mocked(useAuthStore).mockReturnValue({ hasRole: () => true } as any);
    render(<HamburgerMenu />, { wrapper: TestWrapper });

    expect(screen.queryByText('common.module.hub')).toBeNull();

    const menuTrigger = screen.getByRole('button');
    await user.click(menuTrigger);

    expect(await screen.findByText('common.module.hub')).toBeVisible();

    await user.click(menuTrigger);

    await waitFor(() => {
      expect(screen.queryByText('common.module.hub')).toBeNull();
    });
  });
});

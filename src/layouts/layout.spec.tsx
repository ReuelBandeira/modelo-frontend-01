import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HeaderEnum, FooterEnum } from '@enums/layout';

import { themeOptions } from '../test-utils/mocks/themeMock';

vi.mock('@/services/AvNav/get-storage', () => ({
  GetStoragePresignedUrl: vi.fn(),
}));

vi.mock('@/services/get-version', () => ({
  GetVersion: vi.fn().mockResolvedValue({ version: '1.0.0-mock' }),
}));

import { GetVersion } from '@/services/get-version';
import { TimesMovementsLayout } from './index';
import { GetStoragePresignedUrl } from '@/services/AvNav/get-storage';

vi.mock('@/components/UI/Notification', () => ({
  GlobalNotifications: () => <div>GlobalNotifications Mock</div>,
}));
vi.mock('@/components/HamburgerMenu', () => ({
  HamburgerMenu: () => <div>HamburgerMenu Mock</div>,
}));
vi.mock('@/components/UserMenu', () => ({
  UserMenu: () => <div>UserMenu Mock</div>,
}));
vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key, i18n: { language: 'pt-BR' } }),
}));

describe('TimesMovementsLayout', () => {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter initialEntries={['/']}>
      <QueryClientProvider client={queryClient}>
        <MuiThemeProvider theme={testTheme}>
          <StyledThemeProvider theme={testTheme}>
            <Routes>
              <Route path="/" element={children}>
                <Route index element={<div>Página Inicial Outlet</div>} />
              </Route>
            </Routes>
          </StyledThemeProvider>
        </MuiThemeProvider>
      </QueryClientProvider>
    </MemoryRouter>
  );

  beforeEach(() => {
    vi.clearAllMocks();
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('deve renderizar os componentes principais do layout', async () => {
    vi.mocked(GetVersion).mockResolvedValue({ version: '1.0.0-mock' });
    render(<TimesMovementsLayout />, { wrapper: TestWrapper });
    expect(screen.getByText(new RegExp(HeaderEnum.Project, 'i'))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(FooterEnum.Footer, 'i'))).toBeInTheDocument();
    expect(screen.getByText('Página Inicial Outlet')).toBeInTheDocument();
    expect(await screen.findByText(/Api Version: 1.0.0-mock/i)).toBeInTheDocument();
  });

  it('deve alternar a sidebar entre aberta e fechada ao clicar no logo', async () => {
    const user = userEvent.setup();
    render(<TimesMovementsLayout />, { wrapper: TestWrapper });
    const sidebar = screen.getByTestId('sidebar');
    const toggleButton = screen.getByTestId('sidebar-toggle');
    expect(sidebar).toHaveAttribute('data-state', 'closed');
    await user.click(toggleButton);
    expect(sidebar).toHaveAttribute('data-state', 'open');
    await user.click(toggleButton);
    expect(sidebar).toHaveAttribute('data-state', 'closed');
  });

  it('deve abrir o manual em uma nova aba se a URL estiver disponível', async () => {
    const manualKey = 'manual-key.pdf';
    const presignedUrl = 'https://presigned-url.com/manual.pdf';

    vi.stubEnv('VITE_CRONO_MANUAL_URL', manualKey);

    (GetStoragePresignedUrl as any).mockResolvedValue({
      url: presignedUrl,
    });

    const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => null);

    const user = userEvent.setup();

    render(<TimesMovementsLayout />, { wrapper: TestWrapper });

    const manualButton = await screen.findByRole('button', {
      name: 'common.sidebar.manual.viewManual',
    });

    await user.click(manualButton);

    expect(GetStoragePresignedUrl).toHaveBeenCalledWith({
      key: manualKey,
    });

    expect(windowOpenSpy).toHaveBeenCalledWith(presignedUrl, '_blank', 'noopener,noreferrer');
  });

  it('deve mostrar um alerta se a URL do manual não estiver disponível', async () => {
    vi.stubEnv('VITE_CRONO_MANUAL_URL', '');
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const user = userEvent.setup();
    render(<TimesMovementsLayout />, { wrapper: TestWrapper });
    const manualButton = screen.getByRole('button', { name: 'common.sidebar.manual.viewManual' });
    await user.click(manualButton);
    expect(alertSpy).toHaveBeenCalledWith('common.feedbacks.unavailable.title');
  });
});

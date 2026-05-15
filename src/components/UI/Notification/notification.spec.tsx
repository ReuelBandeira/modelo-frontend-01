import { alert } from '@/store/alert';
import { createThemeMode } from '@/styles/theme';
import { ThemeProvider } from '@mui/material';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { GlobalNotifications } from '.';

const mockSetViewNotification = vi.fn();
const mockNotifications = [
  {
    id: 1,
    recent: true,
    new: true,
    title: 'Título',
    date: '2025-08-08T12:00:00Z',
    // subtitle não é usado pelo componente, ele usa t(ModulesBackendEnum[moduleId])
    description: 'Descrição longa de teste',
    moduleId: 7,
    attachments: [],
    onAccess: vi.fn(),
    redirectionLink: '/rota',
  },
];

vi.mock('@/components/UI/Button', () => ({
  Button: ({ children, onClick }: any) => (
    <button data-testid="mock-button" onClick={onClick}>
      {children}
    </button>
  ),
}));

vi.mock('@assets/icons/bell', () => ({
  BellIcon: ({ type }: { type: string }) => <div data-testid="bell-icon">{type}</div>,
}));

vi.mock('@/hooks/useRemoteStore', () => ({
  useRemoteStore: (selector: any) =>
    selector({
      notifications: mockNotifications,
      setViewNotification: mockSetViewNotification,
    }),
}));

vi.mock('@/store/alert', () => ({
  alert: {
    notification: vi.fn(),
  },
}));

vi.mock('@/utils/formatNotificationDate', () => ({
  formatDate: (date: string) => `formatado-${date}`,
}));

vi.mock('@/utils/breakParagraphs', () => ({
  breakIntoParagraphs: (text: string) => text.split('\n'),
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const map: Record<string, string> = {
        'notifications.globalNotification.title': 'Title',
        'notifications.globalNotification.tabRecent': 'Recent',
        'notifications.globalNotification.tabAll': 'All',
        'notifications.globalNotification.empty': 'No notifications',
      };
      return map[key] ?? key;
    },
  }),
}));

describe('GlobalNotifications', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('abre o menu de notificações ao clicar no botão', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <ThemeProvider theme={createThemeMode('light')}>
          <GlobalNotifications />
        </ThemeProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTestId('mock-button'));

    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByTestId('bell-icon')).toHaveTextContent('button-active');
  });

  it('mostra notificações recentes na aba inicial', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <ThemeProvider theme={createThemeMode('light')}>
          <GlobalNotifications />
        </ThemeProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTestId('mock-button'));

    expect(screen.getByText('Título')).toBeInTheDocument();
    expect(screen.getByText(/Descrição longa/)).toBeInTheDocument();
    expect(screen.getByText(/formatado-2025-08-08T12:00:00Z/)).toBeInTheDocument();
  });

  it('dispara alert e setViewNotification ao clicar em uma notificação', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <ThemeProvider theme={createThemeMode('light')}>
          <GlobalNotifications />
        </ThemeProvider>
      </MemoryRouter>
    );
    fireEvent.click(screen.getByTestId('mock-button'));

    fireEvent.click(screen.getByText('Título'));

    expect(alert.notification).toHaveBeenCalledTimes(1);

    expect(mockSetViewNotification).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Título' })
    );
  });
});

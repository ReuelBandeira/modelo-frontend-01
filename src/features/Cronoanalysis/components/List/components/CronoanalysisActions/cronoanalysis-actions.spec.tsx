import { render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { CronoanalysisActions } from './index';
import { themeOptions } from '@/test-utils/mocks/themeMock';
import { useAuthStore } from '@/store/auth';
import { useUserStore } from '@/store/user';
import { GetCollectExists } from '@/features/Cronoanalysis/services/collect-exists';
import { ActionsEnum } from '@/features/Cronoanalysis/enums/tables';

vi.mock('@/components/Menu', () => ({
  Menu: {
    Container: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="menu-container">{children}</div>
    ),
    Item: ({ children, onClick }: { children: React.ReactNode; onClick: () => void }) => (
      <button onClick={onClick}>{children}</button>
    ),
    ListItemIcon: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
  },
}));

vi.mock('@/store/auth');
vi.mock('@/store/user');
vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock('@/features/Cronoanalysis/services/collect-exists', () => ({
  GetCollectExists: vi.fn(),
}));

describe('CronoanalysisActions Component', () => {
  const testTheme = createTheme(themeOptions);
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter>
      <QueryClientProvider client={queryClient}>
        <MuiThemeProvider theme={testTheme}>
          <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
        </MuiThemeProvider>
      </QueryClientProvider>
    </MemoryRouter>
  );

  const USER_ID = {
    OWNER: 1,
    RESPONSIBLE: 2,
    OTHER: 99,
  };

  const scenarios = [
    {
      status: 1,
      user: { keyUseId: USER_ID.RESPONSIBLE },
      roles: ['chronoanalysis:view', 'chronoanalysis:collection'],
      collectExists: false,
      expectedActions: [ActionsEnum.View, ActionsEnum.CollectData],
    },
    {
      status: 1,
      user: { keyUseId: USER_ID.OWNER },
      roles: ['chronoanalysis:view', 'chronoanalysis:update', 'chronoanalysis:cancel'],
      collectExists: false,
      expectedActions: [ActionsEnum.View, ActionsEnum.EditRequest, ActionsEnum.CancelRequest],
    },
    {
      status: 3,
      user: { keyUseId: USER_ID.OWNER },
      roles: ['chronoanalysis:view', 'chronoanalysis:obsolete'],
      collectExists: true,
      expectedActions: [ActionsEnum.View, ActionsEnum.Obsolete],
    },
    {
      status: 6,
      user: { keyUseId: USER_ID.OTHER },
      roles: ['chronoanalysis:view', 'chronoanalysis:approve'],
      collectExists: true,
      expectedActions: [ActionsEnum.View, ActionsEnum.ValidateStudy],
    },
    {
      status: 7,
      user: { keyUseId: USER_ID.RESPONSIBLE },
      roles: ['chronoanalysis:view', 'chronoanalysis:collection'],
      collectExists: true,
      expectedActions: [ActionsEnum.View, ActionsEnum.EditCollection],
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
  });

  describe.each(scenarios)('Cenários de Status e Permissão', (scenario) => {
    it(`deve renderizar as ações corretas para status ${scenario.status} e usuário com roles [${scenario.roles.join(', ')}]`, async () => {
      vi.mocked(useAuthStore).mockReturnValue({
        hasRole: (role: string) => scenario.roles.includes(role),
      } as any);
      vi.mocked(useUserStore).mockReturnValue({ userStore: scenario.user } as any);
      vi.mocked(GetCollectExists).mockResolvedValue(scenario.collectExists);

      render(
        <CronoanalysisActions
          status={scenario.status}
          cronId={100}
          cronOwnerId={USER_ID.OWNER}
          cronResponsibleId={USER_ID.RESPONSIBLE}
          onCancel={vi.fn()}
          onCollect={vi.fn()}
          onEditRequest={vi.fn()}
          onObsolete={vi.fn()}
          onPreviewCollectingData={vi.fn()}
          onStudyValidation={vi.fn()}
          onViewStudyValidation={vi.fn()}
          onPreviewCollectDelay={vi.fn()}
        />,
        { wrapper: TestWrapper }
      );

      await waitFor(() => {
        if (scenario.expectedActions.length > 0) {
          expect(
            screen.getByText(new RegExp(scenario.expectedActions[0], 'i'))
          ).toBeInTheDocument();
        }
      });

      const renderedButtons = screen.queryAllByRole('button');
      expect(renderedButtons).toHaveLength(scenario.expectedActions.length);

      scenario.expectedActions.forEach((actionText) => {
        expect(screen.getByText(new RegExp(actionText, 'i'))).toBeInTheDocument();
      });
    });
  });
});

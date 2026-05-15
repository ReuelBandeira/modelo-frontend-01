import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { WorkflowStatusAccordion } from './WorkflowStatusAccordion';
import { themeOptions } from '../../test-utils/mocks/themeMock';
import { mockWorkflowSteps, mockReprovedStep } from '@/test-utils/mocks/WorkflowSteps';

/* =======================
   MOCKS
======================= */

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'pt-BR' },
  }),
}));

vi.mock('./ModalHIstoric', () => ({
  ModalHistoric: ({ isOpen }: { isOpen: boolean }) => (
    <div data-testid="modal-historic">{isOpen ? 'Modal Aberto' : 'Modal Fechado'}</div>
  ),
}));

vi.mock('@/services/Workflow/get-historic-avnav', () => ({
  GetAVNAVHistoric: vi.fn().mockResolvedValue([]),
}));

/* =======================
   TEST SUITE
======================= */

describe('WorkflowStatusAccordion Component', () => {
  const testTheme = createTheme(themeOptions);

  const createWrapper = () => {
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    });

    return ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={queryClient}>
        <MuiThemeProvider theme={testTheme}>
          <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
        </MuiThemeProvider>
      </QueryClientProvider>
    );
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve renderizar corretamente as etapas (stages) e os status do workflow', () => {
    render(<WorkflowStatusAccordion steps={mockWorkflowSteps} historic={[]} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByText('workflow.actions.request')).toBeInTheDocument();
    expect(screen.getByText(/elian batista/i)).toBeInTheDocument();
    expect(screen.getByText(/28\/08\/2025/)).toBeInTheDocument();
    expect(screen.getByText('workflow.status.dataCollect')).toBeInTheDocument();

    expect(screen.getByText('workflow.actions.dataCollect')).toBeInTheDocument();
    expect(screen.getByText(/john doe/i)).toBeInTheDocument();
    expect(screen.getByText(/29\/08\/2025/)).toBeInTheDocument();
    expect(screen.getByText('workflow.status.inCollect')).toBeInTheDocument();
  });

  it('deve renderizar a tag "reprovado" quando apropriado', () => {
    render(<WorkflowStatusAccordion steps={[mockReprovedStep]} historic={[]} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByText('workflow.tag')).toBeInTheDocument();
  });

  it('deve abrir o modal de histórico ao clicar no botão', async () => {
    const user = userEvent.setup();

    render(<WorkflowStatusAccordion steps={mockWorkflowSteps} historic={mockWorkflowSteps} />, {
      wrapper: createWrapper(),
    });

    expect(screen.getByTestId('modal-historic')).toHaveTextContent('Modal Fechado');

    const historicButton = screen.getByRole('button', {
      name: 'workflow.button',
    });

    await user.click(historicButton);

    expect(screen.getByTestId('modal-historic')).toHaveTextContent('Modal Aberto');
  });
});

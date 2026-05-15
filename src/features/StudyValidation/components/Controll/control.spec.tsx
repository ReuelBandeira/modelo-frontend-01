import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { toast } from 'react-toastify';

import { StudyValidationControll } from './index';
import { themeOptions } from '@/test-utils/mocks/themeMock';
import { alert } from '@/store/alert';
import { putValidateStudy } from '@/features/StudyValidation/services/put-validate-study';
import { useAuthStore } from '@/store/auth';
import { ButtonsEnum } from '../../enums/headers';

vi.mock('@/store/alert');
vi.mock('react-toastify');
vi.mock('@/features/StudyValidation/services/put-validate-study');
vi.mock('@/store/auth');
const mockNavigate = vi.fn();
vi.mock('@/hooks/useSafeNavigate', () => ({
  useSafeNavigate: () => mockNavigate,
}));
vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock('../ModalDescriptFail', () => ({
  ModalDescriptFail: ({ isOpen, handleSend }: { isOpen: boolean; handleSend: () => void }) => {
    if (!isOpen) return null;
    return (
      <div data-testid="modal-descript-fail">
        <button onClick={handleSend}>Enviar Descrição</button>
      </div>
    );
  },
}));

describe('StudyValidationControll Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter initialEntries={[{ state: { mode: 'edit' } }]}>
      <ThemeProvider theme={testTheme}>
        <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
      </ThemeProvider>
    </MemoryRouter>
  );

  const mockProps = {
    id: 123,
    lob: 0.9,
    onIsStudy: vi.fn(),
    status: 6,
    cronUserId: 1,
    amplitude: [1, 2, 1],
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve exibir os botões de Aprovar e Reprovar para um usuário com permissão em modo de edição', () => {
    vi.mocked(useAuthStore).mockReturnValue({ hasRole: () => true } as any);

    render(<StudyValidationControll {...mockProps} />, { wrapper: TestWrapper });

    expect(screen.getByRole('button', { name: ButtonsEnum.Approve })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: ButtonsEnum.Disapprove })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: ButtonsEnum.ViewCollectionData })
    ).toBeInTheDocument();
  });

  it('deve chamar a API para aprovar diretamente ao clicar em Aprovar e confirmar', async () => {
    const user = userEvent.setup();
    vi.mocked(useAuthStore).mockReturnValue({ hasRole: () => true } as any);
    vi.mocked(putValidateStudy).mockResolvedValue({ status: 200 } as any);
    vi.mocked(alert.confirm).mockImplementation((title, desc, onConfirm) => {
      console.log(title, desc);
      onConfirm();
    });

    render(<StudyValidationControll {...mockProps} />, { wrapper: TestWrapper });

    const approveButton = screen.getByRole('button', { name: ButtonsEnum.Approve });
    await user.click(approveButton);

    expect(alert.confirm).toHaveBeenCalled();
    await waitFor(() => {
      expect(putValidateStudy).toHaveBeenCalledWith(
        expect.objectContaining({
          cronId: mockProps.id,
          status: 3,
        })
      );
    });
    expect(toast.success).toHaveBeenCalledWith('study.toasts.approve');
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  it('deve abrir o modal de justificativa ao clicar em Reprovar', async () => {
    const user = userEvent.setup();
    vi.mocked(useAuthStore).mockReturnValue({ hasRole: () => true } as any);

    render(<StudyValidationControll {...mockProps} />, { wrapper: TestWrapper });

    expect(screen.queryByTestId('modal-descript-fail')).toBeNull();

    const disapproveButton = screen.getByRole('button', { name: ButtonsEnum.Disapprove });
    await user.click(disapproveButton);

    expect(screen.getByTestId('modal-descript-fail')).toBeInTheDocument();
  });
});

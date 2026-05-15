import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { CollectionsHeader } from './index';
import { useAuthStore } from '@/store/auth';
import { HeaderEnum } from '@/features/Cronoanalysis/enums/headers';

vi.mock('@components/Header', () => ({
  Header: {
    Container: ({ children }: { children: React.ReactNode }) => <header>{children}</header>,
    About: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
    ProjectName: ({ children }: { children: React.ReactNode }) => <h3>{children}</h3>,
    Title: ({ children }: { children: React.ReactNode }) => <h1>{children}</h1>,
    Actions: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  },
}));

vi.mock('@/components/UI', () => ({
  Button: ({ children, onClick }: { children: React.ReactNode; onClick: () => void }) => (
    <button onClick={onClick}>{children}</button>
  ),
}));

vi.mock('@/store/auth');
vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe('CollectionsHeader Component', () => {
  const visibilityScenarios = [
    { showButton: true, hasRole: true, shouldRender: true, description: 'deve renderizar o botão' },
    {
      showButton: true,
      hasRole: false,
      shouldRender: false,
      description: 'NÃO deve renderizar o botão',
    },
    {
      showButton: false,
      hasRole: true,
      shouldRender: false,
      description: 'NÃO deve renderizar o botão',
    },
    {
      showButton: false,
      hasRole: false,
      shouldRender: false,
      description: 'NÃO deve renderizar o botão',
    },
  ];

  describe.each(visibilityScenarios)(
    'quando showButton é $showButton e o usuário tem permissão: $hasRole',
    ({ showButton, hasRole, shouldRender, description }) => {
      it(description, () => {
        vi.mocked(useAuthStore).mockReturnValue({
          hasRole: (role: string) => (role === 'chronoanalysis:create' ? hasRole : false),
        } as any);

        render(<CollectionsHeader onCreate={vi.fn()} showButton={showButton} />);

        const button = screen.queryByRole('button', { name: HeaderEnum.Button });

        if (shouldRender) {
          expect(button).toBeInTheDocument();
        } else {
          expect(button).toBeNull();
        }
      });
    }
  );

  it('deve chamar a função onCreate quando o botão for clicado', async () => {
    const user = userEvent.setup();
    const handleCreate = vi.fn();

    vi.mocked(useAuthStore).mockReturnValue({ hasRole: () => true } as any);

    render(<CollectionsHeader onCreate={handleCreate} showButton={true} />);

    const createButton = screen.getByRole('button', { name: HeaderEnum.Button });
    await user.click(createButton);

    expect(handleCreate).toHaveBeenCalledTimes(1);
  });
});

import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { MenuActions, Actions } from './index';
import { themeOptions } from '../../../test-utils/mocks/themeMock';

vi.mock('@assets/icons/view', () => ({ ViewIcon: () => <div data-testid="view-icon" /> }));
vi.mock('@assets/icons/edit', () => ({ EditIcon: () => <div data-testid="edit-icon" /> }));
vi.mock('@assets/icons/activate', () => ({
  ActivateIcon: () => <div data-testid="activate-icon" />,
}));
vi.mock('@assets/icons/inactivate', () => ({
  InactivateIcon: () => <div data-testid="inactivate-icon" />,
}));
vi.mock('@assets/icons/duplicateSmall', () => ({
  DuplicateSmallIcon: () => <div data-testid="duplicate-icon" />,
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe('MenuActions Component', () => {
  const testTheme = createTheme(themeOptions);
  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it('deve renderizar os itens de menu baseados nas props e chamar o callback correto ao clicar', async () => {
    const user = userEvent.setup();
    const handleView = vi.fn();
    const handleEdit = vi.fn();
    const handleActivate = vi.fn();

    const mockActions: Actions[] = [
      { name: 'actions.view', onClick: handleView, icon: 'view' },
      { name: 'actions.edit', onClick: handleEdit, icon: 'edit' },
      { name: 'actions.activate', onClick: handleActivate },
    ];

    render(<MenuActions actions={mockActions} />, { wrapper: TestWrapper });

    const menuTrigger = screen.getByRole('button', { name: /abrir menu de opções/i });
    await user.click(menuTrigger);

    const viewItem = await screen.findByRole('menuitem', { name: 'actions.view' });
    const editItem = screen.getByRole('menuitem', { name: 'actions.edit' });
    const activateItem = screen.getByRole('menuitem', { name: 'actions.activate' });

    expect(viewItem).toBeVisible();
    expect(editItem).toBeVisible();
    expect(activateItem).toBeVisible();

    expect(within(viewItem).getByTestId('view-icon')).toBeInTheDocument();
    expect(within(editItem).getByTestId('edit-icon')).toBeInTheDocument();
    expect(within(activateItem).queryByTestId(/icon/)).toBeNull();

    await user.click(editItem);

    expect(handleEdit).toHaveBeenCalledTimes(1);
    expect(handleView).not.toHaveBeenCalled();
    expect(handleActivate).not.toHaveBeenCalled();

    await waitFor(() => {
      expect(screen.queryByRole('menuitem', { name: 'actions.edit' })).toBeNull();
    });
  });
});

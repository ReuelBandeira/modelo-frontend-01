import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { Menu } from './index';
import { themeOptions } from '../../test-utils/mocks/themeMock';

const testTheme = createTheme(themeOptions);

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <StyledThemeProvider theme={testTheme}>
    <MuiThemeProvider theme={testTheme}>{children}</MuiThemeProvider>
  </StyledThemeProvider>
);

describe('Ecossistema do Componente Menu', () => {
  it('deve estar fechado por padrão e abrir ao ser clicado', async () => {
    const user = userEvent.setup();
    render(
      <Menu.Container>
        <Menu.Item>Opção 1</Menu.Item>
        <Menu.Item>Opção 2</Menu.Item>
      </Menu.Container>,
      { wrapper: TestWrapper }
    );

    expect(screen.queryByRole('menuitem', { name: 'Opção 1' })).toBeNull();

    const menuTrigger = screen.getByRole('button', { name: /abrir menu de opções/i });
    await user.click(menuTrigger);

    const menuItem1 = await screen.findByRole('menuitem', { name: 'Opção 1' });
    const menuItem2 = screen.getByRole('menuitem', { name: 'Opção 2' });

    expect(menuItem1).toBeVisible();
    expect(menuItem2).toBeVisible();
  });

  it('deve chamar a função onClick do item e fechar o menu ao clicar em um item', async () => {
    const user = userEvent.setup();
    const onClickItem = vi.fn();

    render(
      <Menu.Container>
        <Menu.Item onClick={onClickItem}>Item Clicável</Menu.Item>
      </Menu.Container>,
      { wrapper: TestWrapper }
    );

    const menuTrigger = screen.getByRole('button', { name: /abrir menu de opções/i });
    await user.click(menuTrigger);

    const menuItem = await screen.findByRole('menuitem', { name: 'Item Clicável' });

    await user.click(menuItem);

    expect(onClickItem).toHaveBeenCalledTimes(1);

    await waitFor(() => {
      expect(screen.queryByRole('menuitem', { name: 'Item Clicável' })).toBeNull();
    });
  });

  it('deve renderizar um ícone customizado quando fornecido', () => {
    const CustomIcon = () => <div data-testid="custom-icon">Ícone</div>;

    render(
      <Menu.Container icon={<CustomIcon />}>
        <Menu.Item>Item</Menu.Item>
      </Menu.Container>,
      { wrapper: TestWrapper }
    );

    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();

    expect(screen.queryByTestId('MoreVertIcon')).toBeNull();
  });
});

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { CronoTooltip } from './index';
import { themeOptions } from '../../../test-utils/mocks/themeMock';

describe('CronoTooltip Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  const tooltipText = 'Este é um tooltip de teste';
  const triggerText = 'Passe o mouse aqui';

  it('NÃO deve abrir o tooltip ao clicar quando formIsValid for true', async () => {
    const user = userEvent.setup();
    render(
      <CronoTooltip formIsValid={true} text={tooltipText} direction="bottom">
        <button>{triggerText}</button>
      </CronoTooltip>,
      { wrapper: TestWrapper }
    );

    const triggerElement = screen.getByRole('button', { name: triggerText });
    await user.click(triggerElement);

    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('deve abrir o tooltip ao clicar quando formIsValid for false', async () => {
    const user = userEvent.setup();
    render(
      <CronoTooltip formIsValid={false} text={tooltipText} direction="bottom">
        <button>{triggerText}</button>
      </CronoTooltip>,
      { wrapper: TestWrapper }
    );

    const triggerElement = screen.getByRole('button', { name: triggerText });
    await user.click(triggerElement);

    const tooltip = await screen.findByRole('tooltip');
    expect(tooltip).toBeInTheDocument();
    expect(tooltip).toHaveTextContent(tooltipText);
  });

  it('deve fechar o tooltip ao clicar novamente no gatilho', async () => {
    const user = userEvent.setup();
    render(
      <CronoTooltip formIsValid={false} text={tooltipText} direction="bottom">
        <button>{triggerText}</button>
      </CronoTooltip>,
      { wrapper: TestWrapper }
    );
    const triggerElement = screen.getByRole('button', { name: triggerText });

    await user.click(triggerElement);
    expect(await screen.findByRole('tooltip')).toBeInTheDocument();

    await user.click(triggerElement);

    await waitFor(() => {
      expect(screen.queryByRole('tooltip')).toBeNull();
    });
  });

  it('deve fechar o tooltip ao clicar fora do componente (click away)', async () => {
    const user = userEvent.setup();
    render(
      <CronoTooltip formIsValid={false} text={tooltipText} direction="bottom">
        <button>{triggerText}</button>
      </CronoTooltip>,
      { wrapper: TestWrapper }
    );
    const triggerElement = screen.getByRole('button', { name: triggerText });

    await user.click(triggerElement);
    expect(await screen.findByRole('tooltip')).toBeInTheDocument();

    await user.click(document.body);

    await waitFor(() => {
      expect(screen.queryByRole('tooltip')).toBeNull();
    });
  });

  it('deve aplicar estilos dinâmicos ao filho quando o tooltip estiver aberto', async () => {
    const user = userEvent.setup();
    render(
      <CronoTooltip formIsValid={false} text={tooltipText} direction="bottom">
        <button>{triggerText}</button>
      </CronoTooltip>,
      { wrapper: TestWrapper }
    );
    const triggerElement = screen.getByRole('button', { name: triggerText });

    await user.click(triggerElement);
    await screen.findByRole('tooltip');

    expect(triggerElement).toHaveStyle({
      backgroundColor: testTheme.palette.buttonConfig.btnConfigOpen,
      color: testTheme.palette.common.white,
    });
  });
});

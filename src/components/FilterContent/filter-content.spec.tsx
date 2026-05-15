import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { FilterContent } from './index';
import { themeOptions } from '../../test-utils/mocks/themeMock';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe('FilterContent Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it('deve renderizar o campo e o valor diretamente quando "conditions" não for fornecido', () => {
    const props = {
      field: 'filter.name',
      value: 'John Doe',
      onClose: vi.fn(),
    };

    render(<FilterContent {...props} />, { wrapper: TestWrapper });

    const contentElement = screen.getByText(/filter.name - John Doe/i);
    expect(contentElement).toBeInTheDocument();
  });

  it('deve renderizar o valor traduzido de "conditions" quando fornecido', () => {
    const props = {
      field: 'filter.status',
      value: 'status_1',
      onClose: vi.fn(),
      conditions: {
        status_1: 'status.pending',
        status_2: 'status.approved',
      },
    };

    render(<FilterContent {...props} />, { wrapper: TestWrapper });

    const contentElement = screen.getByText(/filter.status - status.pending/i);
    expect(contentElement).toBeInTheDocument();
  });

  it('deve chamar a função onClose ao clicar no ícone de fechar', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    const props = {
      field: 'filter.name',
      value: 'John Doe',
      onClose: handleClose,
    };
    render(<FilterContent {...props} />, { wrapper: TestWrapper });

    const closeButton = screen.getByTestId('CloseIcon');
    await user.click(closeButton);

    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});

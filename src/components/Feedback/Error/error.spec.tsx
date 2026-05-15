import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { FeedbackError } from './index';
import { themeOptions } from '../../../test-utils/mocks/themeMock';

vi.mock('@/assets/icons/errorIcon', () => ({
  ErrorIcon: () => <div data-testid="error-icon" />,
}));
vi.mock('@/components/UI', () => ({
  Button: ({ children, onClick }: { children: React.ReactNode; onClick: () => void }) => (
    <button onClick={onClick}>{children}</button>
  ),
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe('FeedbackError Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it('deve renderizar o título e a mensagem, sem o botão, quando a prop de botão não for fornecida', () => {
    const title = 'error.title.generic';
    const message = 'error.message.generic';

    render(<FeedbackError title={title} message={message} />, { wrapper: TestWrapper });

    expect(screen.getByText(title)).toBeInTheDocument();
    expect(screen.getByText(message)).toBeInTheDocument();
    expect(screen.getByTestId('error-icon')).toBeInTheDocument();

    expect(screen.queryByRole('button')).toBeNull();
  });

  it('deve renderizar o botão e chamar a função onClick quando a prop de botão for fornecida', async () => {
    const user = userEvent.setup();
    const handleButtonClick = vi.fn();

    const props = {
      title: 'error.title.connection',
      message: 'error.message.connection',
      button: {
        text: 'button.tryAgain',
        onClick: handleButtonClick,
      },
    };

    render(<FeedbackError {...props} />, { wrapper: TestWrapper });

    expect(screen.getByText(props.title)).toBeInTheDocument();
    expect(screen.getByText(props.message)).toBeInTheDocument();

    const buttonElement = screen.getByRole('button', { name: props.button.text });
    expect(buttonElement).toBeInTheDocument();

    await user.click(buttonElement);

    expect(handleButtonClick).toHaveBeenCalledTimes(1);
  });
});

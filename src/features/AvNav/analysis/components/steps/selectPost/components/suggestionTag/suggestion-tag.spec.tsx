import { render, screen, within } from '@testing-library/react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { SuggestionTag } from './index';
import { themeOptions } from '@/test-utils/mocks/themeMock';
import { SelectPostEnum } from '@/features/AvNav/enums/steps';

vi.mock('@/assets/icons/miniAlert', () => ({
  MiniAlertIcon: () => <div data-testid="mini-alert-icon" />,
}));
vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe('SuggestionTag Component', () => {
  const testTheme = createTheme(themeOptions);
  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it('deve renderizar o ícone, título, descrição e subtítulo corretamente', () => {
    const mockDescription = 'Esta é uma sugestão de teste.';

    render(<SuggestionTag showTitle showSubtitle workstationDesription={mockDescription} />, {
      wrapper: TestWrapper,
    });

    const container = screen.getByTestId('suggestion-tag');

    expect(container).toHaveTextContent(SelectPostEnum.SuggestionTitle);
    expect(container).toHaveTextContent(mockDescription);
    expect(container).toHaveTextContent(SelectPostEnum.SuggestionSubtitle);

    expect(within(container).getByTestId('mini-alert-icon')).toBeInTheDocument();
  });
});

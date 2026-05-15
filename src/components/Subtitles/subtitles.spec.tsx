import { render, screen } from '@testing-library/react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { Subtitles } from './index';
import { themeOptions } from '../../test-utils/mocks/themeMock';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe('Subtitles Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it('deve renderizar o título e as legendas, tratando cores como string e como elemento JSX', () => {
    const mockSubtitles = [
      { color: '#ff0000', text: 'Legenda Vermelha' },
      { color: <span data-testid="custom-icon">ICON</span>, text: 'Legenda com Ícone' },
    ];
    const mockTitle = 'Minhas Legendas';

    render(<Subtitles title={mockTitle} subtitles={mockSubtitles} />, { wrapper: TestWrapper });

    expect(screen.getByText(`${mockTitle} :`)).toBeInTheDocument();

    const subtitleText1 = screen.getByText('Legenda Vermelha');
    const subtitleText2 = screen.getByText('Legenda com Ícone');
    expect(subtitleText1).toBeInTheDocument();
    expect(subtitleText2).toBeInTheDocument();

    const colorCircle = subtitleText1.previousElementSibling;
    expect(colorCircle).toBeInTheDocument();
    expect(colorCircle).toHaveStyle({ background: '#ff0000' });

    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
  });

  it('deve renderizar corretamente mesmo se a lista de legendas estiver vazia', () => {
    const mockTitle = 'Título Vazio';

    render(<Subtitles title={mockTitle} subtitles={[]} />, { wrapper: TestWrapper });

    expect(screen.getByText(`${mockTitle} :`)).toBeInTheDocument();
    expect(screen.queryByText(/Legenda/)).toBeNull();
  });
});

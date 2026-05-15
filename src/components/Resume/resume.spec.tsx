import { render, screen } from '@testing-library/react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import BigNumber from 'bignumber.js';

import { Resume } from './index';
import { themeOptions } from '../../test-utils/mocks/themeMock';
import { useTranslation } from 'react-i18next';

vi.mock('react-i18next');

describe('Resume Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it.each([
    { lang: 'pt-BR', value: 123.45, noDecimal: false, expected: '123,45' },
    { lang: 'en-US', value: 67.89, noDecimal: false, expected: '67.89' },
    { lang: 'pt-BR', value: 500, noDecimal: true, expected: '500' },
    { lang: 'pt-BR', value: new BigNumber(987.65), noDecimal: false, expected: '987,65' },
    { lang: 'en-US', value: new BigNumber(432), noDecimal: true, expected: '432' },
  ])(
    'deve formatar o valor como "$expected" para o idioma "$lang" e noDecimal=$noDecimal',
    ({ lang, value, noDecimal, expected }) => {
      vi.mocked(useTranslation).mockReturnValue({
        i18n: { language: lang },
      } as any);

      render(<Resume text="Título" value={value} color="blue" noDecimal={noDecimal} />, {
        wrapper: TestWrapper,
      });

      expect(screen.getByText(expected)).toBeInTheDocument();
    }
  );

  it('deve renderizar o texto do rodapé (secondText) quando ele for fornecido', () => {
    vi.mocked(useTranslation).mockReturnValue({ i18n: { language: 'pt-BR' } } as any);
    const footerText = 'Informação Adicional';

    render(<Resume text="Título" value={10} color="green" secondText={footerText} />, {
      wrapper: TestWrapper,
    });

    expect(screen.getByText(footerText)).toBeInTheDocument();
  });

  it('NÃO deve renderizar o rodapé (FooterResume) quando secondText não for fornecido', () => {
    vi.mocked(useTranslation).mockReturnValue({ i18n: { language: 'pt-BR' } } as any);

    render(<Resume text="Título" value={10} color="green" />, { wrapper: TestWrapper });

    expect(screen.queryByTestId('resume-footer')).toBeNull();
  });
});

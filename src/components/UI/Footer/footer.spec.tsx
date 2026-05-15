import { render, screen } from '@testing-library/react';
import Footer from '.';
import { FooterEnum } from '@/enums';
import { ThemeProvider } from '@mui/material/styles';
import { createThemeMode } from '@/styles/theme'; // seu criador de tema
import { vi } from 'vitest';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

const mockUseQuery = vi.fn();

vi.mock('@tanstack/react-query', () => ({
  useQuery: (args: any) => mockUseQuery(args),
}));

const theme = createThemeMode('light'); // ou 'dark', conforme quiser testar

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
};

describe('Footer', () => {
  beforeEach(() => {
    mockUseQuery.mockReset();
  });

  it('deve renderizar o texto do rodapé', () => {
    mockUseQuery.mockReturnValue({ data: null, isLoading: false });

    renderWithTheme(<Footer />);
    expect(screen.getByText(FooterEnum.Footer)).toBeInTheDocument();
  });

  it('deve exibir o texto da versão da API quando carregado', () => {
    mockUseQuery.mockReturnValue({ data: { version: '1.2.3' }, isLoading: false });

    renderWithTheme(<Footer />);
    expect(screen.getByText(/Web Version:/)).toBeInTheDocument();
    expect(screen.getByText(/Api Version: 1.2.3/)).toBeInTheDocument();
  });

  it('não deve mostrar versão da API enquanto estiver carregando', () => {
    mockUseQuery.mockReturnValue({ data: null, isLoading: true });

    renderWithTheme(<Footer />);

    expect(screen.getByText(/Web Version:/)).toBeInTheDocument();

    // Espera que não tenha uma versão visível da API, só o label "Api Version:" é fixo no JSX
    expect(screen.getByText(/Web Version:/).textContent).not.toMatch(/Api Version: \S+/);
  });

});

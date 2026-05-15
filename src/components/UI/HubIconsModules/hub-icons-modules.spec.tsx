import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { HubIconsModules } from './index';

import { useRemoteTheme } from '@/hooks/useRemoteTheme';
vi.mock('@/hooks/useRemoteTheme');

vi.mock('@assets/modulos/Temposemovimentos.svg', () => ({ default: 'timeMovements.svg' }));
vi.mock('@assets/modulos/Configuracaodeproducao.svg', () => ({
  default: 'productionConfiguration.svg',
}));
vi.mock('@assets/modulos/Gestaodeequipamentos.svg', () => ({
  default: 'equipamentManagement.svg',
}));
vi.mock('@assets/modulos/Cadastrosgerais.svg', () => ({ default: 'commonRegistrations.svg' }));
vi.mock('@assets/modulos/Cadastrosgeraisd.svg', () => ({ default: 'commonRegistrationsDark.svg' }));
vi.mock('@assets/modulos/Hub.svg', () => ({ default: 'hubLogo.svg' }));

describe('HubIconsModules Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve renderizar o ícone correto para um nome de ícone padrão', () => {
    vi.mocked(useRemoteTheme).mockReturnValue({
      theme: { isDarkMode: false, toggleTheme: vi.fn() },
    });

    render(<HubIconsModules iconName="timeMovements" />);

    const imgElement = screen.getByRole('img', { name: /timeMovements/i });
    expect(imgElement).toBeInTheDocument();
    expect(imgElement).toHaveAttribute('src', 'timeMovements.svg');
  });

  it('deve renderizar o ícone de modo claro para "commonRegistrations" quando isDarkMode é false', () => {
    vi.mocked(useRemoteTheme).mockReturnValue({
      theme: { isDarkMode: false, toggleTheme: vi.fn() },
    });

    render(<HubIconsModules iconName="commonRegistrations" />);

    const imgElement = screen.getByRole('img', { name: /commonRegistrations/i });
    expect(imgElement).toHaveAttribute('src', 'commonRegistrations.svg');
  });

  it('deve renderizar o ícone de modo escuro para "commonRegistrations" quando isDarkMode é true', () => {
    vi.mocked(useRemoteTheme).mockReturnValue({
      theme: { isDarkMode: true, toggleTheme: vi.fn() },
    });

    render(<HubIconsModules iconName="commonRegistrations" />);

    const imgElement = screen.getByRole('img', { name: /commonRegistrations/i });
    expect(imgElement).toHaveAttribute('src', 'commonRegistrationsDark.svg');
  });

  it('deve renderizar uma mensagem de fallback para um nome de ícone inválido', () => {
    vi.mocked(useRemoteTheme).mockReturnValue({
      theme: { isDarkMode: false, toggleTheme: vi.fn() },
    });

    render(<HubIconsModules iconName="invalid-icon-name" />);

    expect(screen.getByText('Icon not found')).toBeInTheDocument();
  });

  it('deve aplicar as dimensões padrão (30x30) quando o tamanho não é especificado', () => {
    vi.mocked(useRemoteTheme).mockReturnValue({
      theme: { isDarkMode: false, toggleTheme: vi.fn() },
    });

    render(<HubIconsModules iconName="hubLogo" />);

    const imgElement = screen.getByRole('img', { name: /hubLogo/i });
    expect(imgElement).toHaveAttribute('width', '30');
    expect(imgElement).toHaveAttribute('height', '30');
  });

  it('deve aplicar as dimensões grandes (60x60) quando o tamanho é "large"', () => {
    vi.mocked(useRemoteTheme).mockReturnValue({
      theme: { isDarkMode: false, toggleTheme: vi.fn() },
    });

    render(<HubIconsModules iconName="hubLogo" size="large" />);

    const imgElement = screen.getByRole('img', { name: /hubLogo/i });
    expect(imgElement).toHaveAttribute('width', '60');
    expect(imgElement).toHaveAttribute('height', '60');
  });
});

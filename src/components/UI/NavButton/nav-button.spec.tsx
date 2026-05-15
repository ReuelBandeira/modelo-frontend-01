import { render, screen } from '@testing-library/react';
import { NavButton } from '.';
import { vi } from 'vitest';

vi.mock('../HubIconsModules', () => ({
  HubIconsModules: ({ iconName }: { iconName: string }) => <div data-testid="icon">{iconName}</div>,
}));

vi.mock('@/hooks/useRemoteRoute', () => ({
  useRemoteRoute: () => ({
    navigate: { navigate: vi.fn() },
  }),
}));

const mockInvalidate = vi.fn();
vi.mock('@tanstack/react-query', () => ({
  useQueryClient: () => ({
    invalidateQueries: mockInvalidate,
  }),
}));

describe('NavButton', () => {

  it('renderiza ícone e label corretamente', () => {
    render(<NavButton iconName="settings" label="Configurações" path="/settings" />);

    expect(screen.getByTestId('icon')).toHaveTextContent('settings');
    expect(screen.getByText('Configurações')).toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { AvnavHeader } from './index';
import { themeOptions } from '@/test-utils/mocks/themeMock';

vi.mock('@/hooks/useSafeNavigate', () => ({
  useSafeNavigate: () => vi.fn(),
}));
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'pt-BR' },
  }),
}));

describe('AvnavHeader Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter>
      <ThemeProvider theme={testTheme}>
        <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
      </ThemeProvider>
    </MemoryRouter>
  );

  it('deve renderizar as informações de ID, IT e LOB baseadas nas props', () => {
    const props = {
      cronId: 123,
      workDoc: 'IT-007',
      lob: '90',
    };

    render(<AvnavHeader {...props} />, { wrapper: TestWrapper });

    expect(screen.getByText(/ID: 123/i)).toBeInTheDocument();
    expect(screen.getByText(/IT: IT-007/i)).toBeInTheDocument();
    expect(screen.getByText(/LOB: 90%/i)).toBeInTheDocument();
  });
});

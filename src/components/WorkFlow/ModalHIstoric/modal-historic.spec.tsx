import { render, screen } from '@testing-library/react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { ModalHistoric } from './index';
import { themeOptions } from '../../../test-utils/mocks/themeMock'; 
import { mockWorkflowSteps } from '@/test-utils/mocks/WorkflowSteps';

vi.mock('@/components/UI', () => ({
  Modal: ({
    children,
    isOpen,
    title,
  }: {
    children: React.ReactNode;
    isOpen: boolean;
    title: string;
  }) => {
    if (!isOpen) {
      return null;
    }
    return (
      <div data-testid="modal-container">
        <h1>{title}</h1>
        {children}
      </div>
    );
  },
}));

vi.mock('@/components/UI/Table', () => ({
  Table: () => <div data-testid="table-mock" />,
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'pt-BR' },
  }),
}));

describe('ModalHistoric Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it('não deve renderizar nada quando isOpen for false', () => {
    render(<ModalHistoric isOpen={false} steps={mockWorkflowSteps} handleClose={vi.fn()} />, {
      wrapper: TestWrapper,
    });

    expect(screen.queryByTestId('modal-container')).toBeNull();
  });

  it('deve renderizar o título e o componente Tabela quando isOpen for true', () => {
    render(<ModalHistoric isOpen={true} steps={mockWorkflowSteps} handleClose={vi.fn()} />, {
      wrapper: TestWrapper,
    });

    expect(screen.getByTestId('modal-container')).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'workflow.table.title' })).toBeInTheDocument();

    expect(screen.getByTestId('table-mock')).toBeInTheDocument();
  });
});

import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { AvnavControl } from '@/features/AvNav/analysis/components/control';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { themeOptions } from '@/test-utils/mocks/themeMock';

const testTheme = createTheme(themeOptions);

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <MuiThemeProvider theme={testTheme}>
    <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
  </MuiThemeProvider>
);

describe('AvnavControl', () => {
  const mockOnCancel = vi.fn();
  const mockOnNext = vi.fn();
  const mockOnSave = vi.fn();
  const mockOnBack = vi.fn();
  const mockOnSaveDraft = vi.fn();

  const defaultProps = {
    onCancel: mockOnCancel,
    onNext: mockOnNext,
    onBack: mockOnBack,
    onSave: mockOnSave,
    onSaveDraft: mockOnSaveDraft,
    activeStep: 3,
    disableNext: false,
    disableBack: false,
  };

  it('deve renderizar os botões principais quando não é o último passo', () => {
  render(
    <AvnavControl
      {...defaultProps}
      activeStep={1} // 👈 garante que o botão NEXT aparece
    />,
    { wrapper: TestWrapper }
  );

  expect(screen.getByRole('button', { name: /avnav.controls.back/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /avnav.controls.next/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /avnav.controls.saveDraft/i })).toBeInTheDocument();
});

it('deve renderizar os botões principais no último passo', () => {
  render(
    <AvnavControl
      {...defaultProps}
      activeStep={3} // 👈 força render do botão Finalize
    />,
    { wrapper: TestWrapper }
  );

  expect(screen.getByRole('button', { name: /avnav.controls.back/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /avnav.controls.finalize/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /avnav.controls.saveDraft/i })).toBeInTheDocument();
});



 it('deve chamar onNext ao clicar no botão Next quando não é o último passo', () => {
  render(
    <AvnavControl
      {...defaultProps}
      activeStep={1}
    />,
    { wrapper: TestWrapper }
  );

  fireEvent.click(screen.getByRole('button', { name: /avnav.controls.next/i }));

  expect(defaultProps.onNext).toHaveBeenCalled();
});

it('deve chamar onSave ao clicar no botão Finalize quando activeStep = 3', () => {
  render(
    <AvnavControl
      {...defaultProps}
      activeStep={3}
    />,
    { wrapper: TestWrapper }
  );

  fireEvent.click(screen.getByRole('button', { name: /avnav.controls.finalize/i }));

  expect(defaultProps.onSave).toHaveBeenCalled();
});


  it('deve chamar onBack ao clicar no botão Back', () => {
    render(<AvnavControl {...defaultProps} />, { wrapper: TestWrapper });

    fireEvent.click(screen.getByRole('button', { name: /avnav.controls.back/i }));
    expect(mockOnBack).toHaveBeenCalled();
  });

  it('deve chamar onSaveDraft ao clicar no botão Salvar rascunho', () => {
    render(<AvnavControl {...defaultProps} />, { wrapper: TestWrapper });

    fireEvent.click(screen.getByRole('button', { name: /avnav.controls.saveDraft/i }));
    expect(mockOnSaveDraft).toHaveBeenCalled();
  });

  it('deve renderizar botão Cancel em vez de Back quando disableBack é true', () => {
    render(<AvnavControl {...defaultProps} disableBack={true} />, { wrapper: TestWrapper });

    expect(screen.getByRole('button', { name: /avnav.controls.cancel/i })).toBeInTheDocument();
  });
});

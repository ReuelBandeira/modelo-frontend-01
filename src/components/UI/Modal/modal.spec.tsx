import { createThemeMode } from '@/styles/theme';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { describe, expect, it, vi } from 'vitest';
import { Modal, ModalProps } from '.';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

vi.mock('@/assets/icons/detailsEdit', () => ({
  DetailsEditIcon: () => <div data-testid="details-edit-icon" />,
}));

vi.mock('@/components/UI', () => ({
  Button: ({ children, onClick, variant, type, disabled, ...props }: any) => (
    <button
      onClick={onClick}
      data-variant={variant}
      data-type={type}
      disabled={disabled}
      data-testid={props['data-testid'] || 'button'}
      {...props}
    >
      {children}
    </button>
  ),
}));

vi.mock('@components/Dialog', () => ({
  Dialog: {
    Content: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="dialog-content">{children}</div>
    ),
    Container: ({ children, open, onClose, ...props }: any) =>
      open ? (
        <div data-testid="dialog-container" {...props}>
          {children}
        </div>
      ) : null,
  },
}));

vi.mock('./styles', () => ({
  Dialog: ({ children, open, ...props }: any) =>
    open ? (
      <div data-testid="modal-dialog" {...props}>
        {children}
      </div>
    ) : null,
  Title: ({ children }: { children: React.ReactNode }) => (
    <h2 data-testid="modal-title">{children}</h2>
  ),
  Actions: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="modal-actions">{children}</div>
  ),
  Divider: () => <hr data-testid="modal-divider" />,
  EditButton: ({ children, onClick, ...props }: any) => (
    <button onClick={onClick} data-testid="modal-edit-button" {...props}>
      {children}
    </button>
  ),
}));

vi.mock('@/enums/button', () => ({
  ButtonsEnum: {
    Cancel: 'common.buttons.cancel',
    Save: 'common.buttons.save',
  },
}));

vi.mock('@/styles/theme/colors', () => ({
  COLORS_DEPRECATED: {
    common: { white: '#ffffff', black: '#000000' },
    primary: { '500': '#0050DC', '600': '#1B4DA4', '700': '#0A2A61' },
    grey: { '50': '#F9F9F9', '900': '#171717' },
    extraNeutral: { '01': '#F5F5F5', '02': '#1A1A1A', '03': '#2A2A2A' },
  },
}));

function TestWrapper({ children }: { children: React.ReactNode }) {
  const theme = createThemeMode('light');

  return (
    <MuiThemeProvider theme={theme}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );
}

describe('Modal Component', () => {
  const baseProps = {
    isOpen: true,
    onClose: vi.fn(),
    children: <div data-testid="modal-content">Test Content</div>,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Modo Default', () => {
    const defaultProps: ModalProps = {
      ...baseProps,
      mode: 'default',
      title: 'Test Title',
    };

    it('renderiza modal em modo default', () => {
      render(
        <TestWrapper>
          <Modal {...defaultProps} />
        </TestWrapper>
      );

      expect(screen.getByText('Test Title')).toBeInTheDocument();
      expect(screen.getByTestId('modal-content')).toBeInTheDocument();
      expect(screen.getByTestId('dialog-content')).toBeInTheDocument();
    });

    it('renderiza footer quando hasFooter é fornecido', () => {
      const propsWithFooter: ModalProps = {
        ...defaultProps,
        hasFooter: {
          disableSubmit: false,
          onSubmit: vi.fn(),
        },
      };

      render(
        <TestWrapper>
          <Modal {...propsWithFooter} />
        </TestWrapper>
      );

      expect(screen.getByText('common.buttons.cancel')).toBeInTheDocument();
      expect(screen.getByText('common.buttons.save')).toBeInTheDocument();
    });

    it('chama onSubmit quando botão save é clicado', () => {
      const mockOnSubmit = vi.fn();
      const propsWithFooter: ModalProps = {
        ...defaultProps,
        hasFooter: {
          disableSubmit: false,
          onSubmit: mockOnSubmit,
        },
      };

      render(
        <TestWrapper>
          <Modal {...propsWithFooter} />
        </TestWrapper>
      );

      const saveButton = screen.getByText('common.buttons.save');
      fireEvent.click(saveButton);

      expect(mockOnSubmit).toHaveBeenCalledTimes(1);
    });
  });

  describe('Modo Create', () => {
    const createProps: ModalProps = {
      ...baseProps,
      mode: 'create',
      title: 'Create Title',
      isOpenAlertExit: false,
      isOpenAlertSave: false,
      disableSubmit: false,
      onSubmit: vi.fn(),
    };

    it('renderiza modal em modo create', () => {
      render(
        <TestWrapper>
          <Modal {...createProps} />
        </TestWrapper>
      );

      expect(screen.getByText('Create Title')).toBeInTheDocument();
      expect(screen.getByTestId('modal-content')).toBeInTheDocument();
    });

    it('renderiza botões de ação no modo create', () => {
      render(
        <TestWrapper>
          <Modal {...createProps} />
        </TestWrapper>
      );

      expect(screen.getByText('common.buttons.cancel')).toBeInTheDocument();
      expect(screen.getByText('common.buttons.save')).toBeInTheDocument();
    });
  });

  describe('Modo Preview', () => {
    const previewProps: ModalProps = {
      ...baseProps,
      mode: 'preview',
      previewTitle: 'Preview Title',
      editTitle: 'Edit Title',
      isOpenAlertExit: false,
      isOpenAlertSave: false,
      disableSubmit: false,
      onEdit: vi.fn(),
      onSubmit: vi.fn(),
    };

    it('renderiza modal em modo preview', () => {
      render(
        <TestWrapper>
          <Modal {...previewProps} />
        </TestWrapper>
      );

      expect(screen.getByText('Preview Title')).toBeInTheDocument();
      expect(screen.getByTestId('details-edit-icon')).toBeInTheDocument();
    });

    it('chama onEdit quando botão de editar é clicado', () => {
      const mockOnEdit = vi.fn();
      const propsWithEdit: ModalProps = {
        ...previewProps,
        onEdit: mockOnEdit,
      };

      render(
        <TestWrapper>
          <Modal {...propsWithEdit} />
        </TestWrapper>
      );

      const editButton = screen.getByTestId('details-edit-icon').closest('button');
      if (editButton) {
        fireEvent.click(editButton);
        expect(mockOnEdit).toHaveBeenCalledTimes(1);
      }
    });
  });

  describe('Modo Edit', () => {
    const editProps: ModalProps = {
      ...baseProps,
      mode: 'edit',
      previewTitle: 'Preview Title',
      editTitle: 'Edit Title',
      isOpenAlertExit: false,
      isOpenAlertSave: false,
      disableSubmit: false,
      onEdit: vi.fn(),
      onSubmit: vi.fn(),
    };

    it('renderiza modal em modo edit', () => {
      render(
        <TestWrapper>
          <Modal {...editProps} />
        </TestWrapper>
      );

      expect(screen.getByText('Edit Title')).toBeInTheDocument();
      expect(screen.getByText('common.buttons.cancel')).toBeInTheDocument();
      expect(screen.getByText('common.buttons.save')).toBeInTheDocument();
    });

    it('não exibe botão de editar no modo edit', () => {
      render(
        <TestWrapper>
          <Modal {...editProps} />
        </TestWrapper>
      );

      expect(screen.queryByTestId('details-edit-icon')).not.toBeInTheDocument();
    });
  });

  describe('Modo OnlyPreview', () => {
    const onlyPreviewProps: ModalProps = {
      ...baseProps,
      mode: 'onlyPreview',
      title: 'Only Preview Title',
    };

    it('renderiza modal em modo onlyPreview', () => {
      render(
        <TestWrapper>
          <Modal {...onlyPreviewProps} />
        </TestWrapper>
      );

      expect(screen.getByText('Only Preview Title')).toBeInTheDocument();
      expect(screen.getByTestId('modal-content')).toBeInTheDocument();
    });

    it('renderiza apenas botão de cancelar quando hasFooter é fornecido', () => {
      const propsWithFooter: ModalProps = {
        ...onlyPreviewProps,
        hasFooter: {
          cancel: 'custom.cancel',
        },
      };

      render(
        <TestWrapper>
          <Modal {...propsWithFooter} />
        </TestWrapper>
      );

      expect(screen.getByText('custom.cancel')).toBeInTheDocument();
      expect(screen.queryByText('common.buttons.save')).not.toBeInTheDocument();
    });
  });

  describe('Comportamento geral', () => {
    it('chama onClose quando botão cancelar é clicado', () => {
      const mockOnClose = vi.fn();
      const props: ModalProps = {
        ...baseProps,
        mode: 'default',
        title: 'Test',
        onClose: mockOnClose,
        hasFooter: {
          disableSubmit: false,
          onSubmit: vi.fn(),
        },
      };

      render(
        <TestWrapper>
          <Modal {...props} />
        </TestWrapper>
      );

      const cancelButton = screen.getByText('common.buttons.cancel');
      fireEvent.click(cancelButton);

      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });

    it('não renderiza conteúdo quando isOpen é false', () => {
      const props: ModalProps = {
        ...baseProps,
        mode: 'default',
        title: 'Test',
        isOpen: false,
      };

      render(
        <TestWrapper>
          <Modal {...props} />
        </TestWrapper>
      );

      expect(screen.queryByTestId('modal-dialog')).not.toBeInTheDocument();
      expect(screen.queryByTestId('modal-title')).not.toBeInTheDocument();
    });

    it('desabilita botão save quando disableSubmit é true', () => {
      const props: ModalProps = {
        ...baseProps,
        mode: 'create',
        title: 'Test',
        isOpenAlertExit: false,
        isOpenAlertSave: false,
        disableSubmit: true,
        onSubmit: vi.fn(),
      };

      render(
        <TestWrapper>
          <Modal {...props} />
        </TestWrapper>
      );

      const saveButton = screen.getByText('common.buttons.save');
      expect(saveButton).toBeDisabled();
    });
  });
});

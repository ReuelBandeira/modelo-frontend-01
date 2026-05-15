import { render, screen, fireEvent } from '@testing-library/react';
import { useForm } from 'react-hook-form';
import { describe, it, expect, vi } from 'vitest';
import { Input } from '.';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

vi.mock('@/assets/icons/close', () => ({
  CloseIcon: ({ onClick }: { onClick: () => void }) => (
    <div data-testid="close-icon" onClick={onClick}>
      ×
    </div>
  ),
}));

function TestWrapper({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}

function InputTestComponent(props: any) {
  const { control } = useForm({
    defaultValues: {
      testField: '',
    },
  });

  return (
    <TestWrapper>
      <Input
        id="test-input"
        label="Test Label"
        control={control}
        controlName="testField"
        {...props}
      />
    </TestWrapper>
  );
}

describe('Input Component', () => {
  it('renderiza o input com label corretamente', () => {
    render(<InputTestComponent />);

    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('permite digitar no input', () => {
    render(<InputTestComponent />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'test value' } });

    expect(input).toHaveValue('test value');
  });

  it('chama onInputChange quando o valor muda', () => {
    const onInputChange = vi.fn();
    render(<InputTestComponent onInputChange={onInputChange} />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'new value' } });

    expect(onInputChange).toHaveBeenCalledWith('new value');
  });

  it('exibe botão de limpar quando hasCleanButton é true e há valor', () => {
    function InputWithCleanButtonComponent() {
      const { control } = useForm({
        defaultValues: {
          testField: 'some value',
        },
      });

      return (
        <TestWrapper>
          <Input
            id="test-input"
            label="Test Label"
            control={control}
            controlName="testField"
            hasCleanButton={true}
          />
        </TestWrapper>
      );
    }

    render(<InputWithCleanButtonComponent />);

    expect(screen.getByTestId('close-icon')).toBeInTheDocument();
  });

  it('limpa o campo quando o botão de limpar é clicado', () => {
    function InputWithValueComponent() {
      const { control } = useForm({
        defaultValues: {
          testField: 'some value',
        },
      });

      return (
        <TestWrapper>
          <Input
            id="test-input"
            label="Test Label"
            control={control}
            controlName="testField"
            hasCleanButton={true}
          />
        </TestWrapper>
      );
    }

    render(<InputWithValueComponent />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    const clearButton = screen.getByTestId('close-icon');

    expect(input.value).toBe('some value');

    fireEvent.click(clearButton);

    expect(input.value).toBe('');
  });

  it('aplica formatação quando formatData é fornecido', () => {
    const formatData = {
      pattern: /[^0-9]/g,
    };

    render(<InputTestComponent formatData={formatData} />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'abc123def' } });

    expect(input).toHaveValue('123');
  });

  it('exibe input desabilitado quando disabled é true', () => {
    render(<InputTestComponent disabled={true} />);

    const input = screen.getByRole('textbox');
    expect(input).toBeDisabled();
  });

  it('renderiza com diferentes tamanhos', () => {
    const { rerender } = render(<InputTestComponent size="small" />);
    let input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();

    rerender(<InputTestComponent size="medium" />);
    input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();

    rerender(<InputTestComponent />);
    input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
  });
});

describe('Input Component - Form Validation', () => {
  function ValidationTestComponent() {
    const { control } = useForm({
      defaultValues: {
        testField: '',
      },
      mode: 'onChange',
    });

    return (
      <TestWrapper>
        <Input
          id="test-input"
          label="Required Field"
          control={control}
          controlName="testField"
          hasAdornmentError={true}
        />
      </TestWrapper>
    );
  }

  it('renderiza sem erro inicial', () => {
    render(<ValidationTestComponent />);

    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});

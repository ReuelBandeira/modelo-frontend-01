import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

import { Textarea, TextareaProps } from './index';
import { themeOptions } from '../../../test-utils/mocks/themeMock';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

type TestFormValues = {
  myTextarea: string;
};

describe('Textarea Component', () => {
  const testTheme = createTheme(themeOptions);

  const ThemeWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  const TestComponent = (
    props: Partial<TextareaProps<TestFormValues>> & {
      defaultValues?: TestFormValues;
      schema?: yup.AnyObjectSchema;
    }
  ) => {
    const { control, watch } = useForm<TestFormValues>({
      defaultValues: props.defaultValues ?? { myTextarea: '' },
      resolver: props.schema ? yupResolver(props.schema) : undefined,
      mode: 'onBlur',
    });
    const currentValue = watch('myTextarea');

    return (
      <div>
        <Textarea label="Minha Textarea" control={control} controlName="myTextarea" {...props} />
        <div data-testid="current-value">{currentValue}</div>
      </div>
    );
  };

  it('deve atualizar o valor do formulário quando o usuário digita', async () => {
    const user = userEvent.setup();
    render(<TestComponent />, { wrapper: ThemeWrapper });

    const textarea = screen.getByLabelText(/minha textarea/i);
    await user.type(textarea, 'Olá mundo');

    expect(textarea).toHaveValue('Olá mundo');
    expect(screen.getByTestId('current-value')).toHaveTextContent('Olá mundo');
  });

  it('deve exibir e atualizar a contagem de caracteres', async () => {
    const user = userEvent.setup();
    const maxChars = 50;
    render(<TestComponent characterCount={{ max: maxChars }} />, { wrapper: ThemeWrapper });

    expect(screen.getByText(`0/${maxChars}`)).toBeInTheDocument();

    const textarea = screen.getByLabelText(/minha textarea/i);
    await user.type(textarea, 'teste');

    expect(screen.getByText(`5/${maxChars}`)).toBeInTheDocument();
  });

  it('deve formatar o input, removendo caracteres indesejados', async () => {
    const user = userEvent.setup();
    const patternToRemoveNonDigits = /[^0-9]/g;
    render(<TestComponent formatData={{ pattern: patternToRemoveNonDigits }} />, {
      wrapper: ThemeWrapper,
    });

    const textarea = screen.getByLabelText(/minha textarea/i);
    await user.type(textarea, 'abc123def456ghi');

    expect(textarea).toHaveValue('123456');
    expect(screen.getByTestId('current-value')).toHaveTextContent('123456');
  });

  it('deve exibir uma mensagem de erro quando o campo for inválido', async () => {
    const errorMessage = 'Deve ter no mínimo 10 caracteres';
    const schema = yup.object({
      myTextarea: yup.string().min(10, errorMessage),
    });
    render(<TestComponent schema={schema} defaultValues={{ myTextarea: 'curto' }} />, {
      wrapper: ThemeWrapper,
    });

    const textarea = screen.getByLabelText(/minha textarea/i);
    fireEvent.blur(textarea);

    expect(await screen.findByText(errorMessage)).toBeInTheDocument();
  });
});

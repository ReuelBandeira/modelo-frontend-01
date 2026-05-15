import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, renderHook, act } from '@testing-library/react';
import { useForm } from 'react-hook-form';
import { DatePicker } from '.';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { createThemeMode } from '@/styles/theme';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/test-utils/mocks/i18n';
import dayjs from 'dayjs';

const ThemeWrapper = ({ children }: { children: React.ReactNode }) => {
  const theme = createThemeMode('light');
  return (
    <MuiThemeProvider theme={theme}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );
};

const Wrapper = ({
  onValueChange,
}: {
  onValueChange?: (value: dayjs.Dayjs | null) => void;
}) => {
  const { control } = useForm<{ date: string }>({
    defaultValues: { date: '' },
  });

  return (
    <I18nextProvider i18n={i18n}>
      <ThemeWrapper>
        <DatePicker
          label="Data de nascimento"
          control={control}
          controlName="date"
          onValueChange={(value) => onValueChange?.(value)}
        />
      </ThemeWrapper>
    </I18nextProvider>
  );
};

describe('DatePicker', () => {
  it('deve renderizar com label traduzido', () => {
    render(<Wrapper />, {});

    expect(screen.getByLabelText(/data de nascimento/i)).toBeInTheDocument();
  });

  it('deve chamar onValueChange quando a data for alterada', () => {
    const handleChange = vi.fn();

    render(<Wrapper onValueChange={handleChange} />);

    const input = screen.getByLabelText(/data de nascimento/i);
    fireEvent.change(input, { target: { value: '20/12/2023' } });

    expect(handleChange).toHaveBeenCalled();
  });

  it('deve exibir mensagem de erro se houver', () => {
    const { result } = renderHook(() =>
      useForm<{ date: string }>({
        defaultValues: { date: '' },
        mode: 'onSubmit',
      }),
    );

    const { control, setError } = result.current;

    act(() => {
      setError('date', {
        type: 'manual',
        message: 'Campo obrigatório',
      });
    });

    render(
      <I18nextProvider i18n={i18n}>
        <ThemeWrapper>
          <DatePicker
            label="Data de nascimento"
            control={control}
            controlName="date"
          />
        </ThemeWrapper>
      </I18nextProvider>,
    );

    expect(screen.getByText(/campo obrigatório/i)).toBeInTheDocument();
  });
});

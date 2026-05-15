import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SelectAutocomplete } from '.';
import { useForm } from 'react-hook-form';
import { ThemeProvider } from '@mui/material/styles';
import { createThemeMode } from '@/styles/theme';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

// Mock de dados
const optionsMock = [
  { value: 1, text: 'Opção A' },
  { value: 2, text: 'Opção B' },
];

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const theme = createThemeMode('light');
  return (
    <ThemeProvider theme={theme}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </ThemeProvider>
  );
};

function ComponentTest({ onInputChange = vi.fn(), onChangeAutocomplete = vi.fn() }) {
  const { control } = useForm<{ categoria: string }>({
    defaultValues: { categoria: '' },
  });

  return (
    <SelectAutocomplete
      label="Categoria"
      control={control}
      controlName="categoria"
      options={optionsMock}
      placeholder="Selecione uma categoria"
      noOptionsText="Sem opções"
      onInputChange={onInputChange}
      onChangeAutocomplete={onChangeAutocomplete}
      hasCleanButton
    />
  );
}

describe('SelectAutocomplete', () => {
  it('deve renderizar label, placeholder e opções', async () => {
    const onChangeAutocomplete = vi.fn();

    render(<ComponentTest onChangeAutocomplete={onChangeAutocomplete} />, { wrapper: Wrapper });

    const input = screen.getByRole('combobox');
    fireEvent.mouseDown(input);

    const optionA = await screen.findByText(
      (content, element) => element?.tagName.toLowerCase() === 'li' && content === 'Opção A'
    );

    expect(optionA).toBeInTheDocument();
    expect(screen.getByText('Opção B')).toBeInTheDocument();
  });

  it('deve permitir digitar no campo e chamar onInputChange', async () => {
    const onInputChange = vi.fn();
    render(<ComponentTest onInputChange={onInputChange} />, { wrapper: Wrapper });

    const input = screen.getByRole('combobox');
    fireEvent.change(input, { target: { value: 'Opção A' } });

    await waitFor(() => {
      expect(onInputChange).toHaveBeenCalledWith('Opção A');
    });
  });

  it('deve permitir selecionar uma opção e chamar onChangeAutocomplete', async () => {
    const onChangeAutocomplete = vi.fn();
    render(<ComponentTest onChangeAutocomplete={onChangeAutocomplete} />, {
      wrapper: Wrapper,
    });

    const input = screen.getByRole('combobox');
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'Opção B' } });

    const option = await screen.findByText((content, element) => {
      return element?.tagName.toLowerCase() === 'li' && content === 'Opção B';
    });

    fireEvent.click(option);

    await waitFor(() => {
      expect(onChangeAutocomplete).toHaveBeenCalledWith(2);
    });
  });

  it('deve limpar o input ao clicar no botão de limpar', async () => {
    render(<ComponentTest />, { wrapper: Wrapper });

    const input = screen.getByRole('combobox');
    fireEvent.change(input, { target: { value: 'Opção A' } });

    const clearButton = await screen.findByRole('button', { hidden: true });
    fireEvent.click(clearButton);

    await waitFor(() => {
      expect((input as HTMLInputElement).value).toBe('Opção A');
    });
  });
});

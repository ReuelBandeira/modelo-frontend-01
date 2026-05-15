import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { FormProvider, useForm } from 'react-hook-form';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { themeOptions } from '@/test-utils/mocks/themeMock';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (k: string) => k }),
}));

vi.mock('../..', () => ({
  timeToSeconds: (s: string) => {
    const [mm = '0', ss = '0'] = s.split(':');
    const m = Number(mm);
    const sN = Number(ss);
    return (isNaN(m) ? 0 : m) * 60 + (isNaN(sN) ? 0 : sN);
  },
}));

vi.mock('../maskedTime', async () => {
  const { useFormContext, Controller } = await import('react-hook-form');

  return {
    MaskedTimeInput: (props: any) => {
      const { control } = useFormContext();
      const name = props?.inputProps?.name ?? props?.name ?? 'masked';
      const id = props?.id ?? name;
      const onAccept = props?.inputProps?.onAccept;

      return (
        <Controller
          name={name}
          control={control as any}
          render={({ field }) => (
            <input
              id={id}
              aria-label={props?.label ?? id}
              value={field.value ?? ''}
              onChange={(e) => {
                const v = (e.target as HTMLInputElement).value;
                field.onChange(v);
                onAccept?.(v);
              }}
            />
          )}
        />
      );
    },
  };
});

vi.mock('@/components/UI/Input', async () => {
  const { useFormContext, Controller } = await import('react-hook-form');
  return {
    Input: <T extends Record<string, any>>({
      controlName,
      label,
      id,
      disabled,
    }: {
      controlName: keyof T | string;
      label: string;
      id?: string;
      disabled?: boolean;
    }) => {
      const { control } = useFormContext();
      return (
        <div>
          <label htmlFor={id}>{label}</label>
          <Controller
            name={controlName as string}
            control={control as any}
            render={({ field }) => (
              <input
                id={id}
                aria-label={label}
                disabled={disabled}
                value={field.value ?? ''}
                onChange={(e) => field.onChange((e.target as HTMLInputElement).value)}
              />
            )}
          />
        </div>
      );
    },
  };
});

vi.mock('@/components/UI/Select', async () => {
  const { useFormContext, Controller } = await import('react-hook-form');

  return {
    Select: <T extends Record<string, any>>({
      controlName,
      label,
      id,
      options,
      ...rest
    }: {
      controlName: keyof T | string;
      label: string;
      id?: string;
      options: Array<{ text: string; value: number | string }>;
    }) => {
      const { control } = useFormContext();
      return (
        <div>
          <label htmlFor={id}>{label}</label>
          <Controller
            name={controlName as string}
            control={control as any}
            render={({ field }) => (
              <select
                id={id}
                aria-label={label}
                data-testid={id}
                value={field.value ?? ''}
                onChange={(e) => field.onChange((e.target as HTMLSelectElement).value)}
                {...rest}
              >
                <option value="" />
                {options.map((opt) => (
                  <option key={String(opt.value)} value={String(opt.value)}>
                    {opt.text}
                  </option>
                ))}
              </select>
            )}
          />
        </div>
      );
    },
  };
});

vi.mock('@/components/UI/Textarea', async () => {
  const { useFormContext, Controller } = await import('react-hook-form');

  return {
    Textarea: <T extends Record<string, any>>({
      controlName,
      label,
      id,
      ...rest
    }: {
      controlName: keyof T | string;
      label: string;
      id?: string;
    }) => {
      const { control } = useFormContext();
      return (
        <div>
          <label htmlFor={id}>{label}</label>
          <Controller
            name={controlName as string}
            control={control as any}
            render={({ field }) => (
              <textarea
                id={id}
                aria-label={label}
                value={field.value ?? ''}
                onChange={(e) => field.onChange((e.target as HTMLTextAreaElement).value)}
                {...rest}
              />
            )}
          />
        </div>
      );
    },
  };
});

import { TimeMarker } from '.';

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm<any>({
    defaultValues: {
      typeOperation: '',
      classification: '',
      workArea: '',
      description: '',
      startTime: '',
      endTime: '',
      totalTime: '',
    },
  });
  const queryClient = new QueryClient();
  const testTheme = createTheme(themeOptions);

  return (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>
        <QueryClientProvider client={queryClient}>
          <FormProvider {...methods}>{children}</FormProvider>
        </QueryClientProvider>
      </StyledThemeProvider>
    </MuiThemeProvider>
  );
};

const baseProps = {
  periods: [],
  onAddPeriod: vi.fn(),
};

describe('TimeMarker', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renderiza os campos principais com os labels (chaves i18n)', () => {
    render(<TimeMarker {...baseProps} maskKey="1" />, { wrapper: TestWrapper });

    expect(screen.getByLabelText('avnav.classification.form.typeOperation')).toBeInTheDocument();
    expect(screen.getByLabelText('avnav.classification.form.classification')).toBeInTheDocument();
    expect(screen.getByLabelText('avnav.classification.form.workZone')).toBeInTheDocument();
    expect(screen.getByLabelText('avnav.classification.form.description')).toBeInTheDocument();
    expect(screen.getByLabelText('avnav.classification.form.startTime')).toBeInTheDocument();
    expect(screen.getByLabelText('avnav.classification.form.endTime')).toBeInTheDocument();
    expect(screen.getByLabelText('avnav.classification.form.totalTime')).toBeInTheDocument();
  });

  it('calcula e preenche totalTime quando startTime < endTime (formato decimal)', async () => {
    render(<TimeMarker {...baseProps} maskKey="1" />, { wrapper: TestWrapper });

    const start = screen.getByLabelText('avnav.classification.form.startTime') as HTMLInputElement;
    const end = screen.getByLabelText('avnav.classification.form.endTime') as HTMLInputElement;
    const total = screen.getByLabelText('avnav.classification.form.totalTime') as HTMLInputElement;

    fireEvent.change(start, { target: { value: '00,05' } });
    fireEvent.change(end, { target: { value: '00,20' } });

    await waitFor(() => {
      expect(total).toHaveValue('00,15');
    });
  });

  it('limpa totalTime quando endTime <= startTime', async () => {
    render(<TimeMarker {...baseProps} maskKey="1" />, { wrapper: TestWrapper });

    const start = screen.getByLabelText('avnav.classification.form.startTime');
    const end = screen.getByLabelText('avnav.classification.form.endTime');
    const total = screen.getByLabelText('avnav.classification.form.totalTime');

    fireEvent.change(start, { target: { value: '00,20' } });
    fireEvent.change(end, { target: { value: '00,10' } });

    await waitFor(() => {
      expect(total).toHaveValue('');
    });
  });

  it('filtra opções de zona quando maskKey="2" (mostra apenas A, B e C)', () => {
    render(<TimeMarker {...baseProps} maskKey="2" />, { wrapper: TestWrapper });

    const zoneSelect = screen.getByTestId('zone-type-id') as HTMLSelectElement;
    const options = Array.from(zoneSelect.querySelectorAll('option')).map((o) => o.textContent);

    expect(options).toEqual(expect.arrayContaining(['A', 'B', 'C']));
    expect(options).not.toEqual(expect.arrayContaining(['AA', 'D']));
  });
});
import { render, screen, act } from '@testing-library/react';
import { DateRangePicker } from '.';
import { vi } from 'vitest';

const mockTrigger = vi.fn();
const mockGetValues = vi.fn();
const mockControl = {} as any;

vi.mock('@/components/UI/DatePicker', () => ({
  DatePicker: ({ label, onValueChange, controlId }: any) => (
    <div>
      <span data-testid={`label-${controlId}`}>{label}</span>
      <button
        data-testid={`change-${controlId}`}
        onClick={() =>
          onValueChange('2025-08-08', {
            onChange: vi.fn(),
          })
        }
      >
        change
      </button>
    </div>
  ),
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe('DateRangePicker', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
  });

  it('renderiza com labels padrão traduzidos', () => {
    render(
      <DateRangePicker
        startFieldName="start"
        endFieldName="end"
        control={mockControl}
        trigger={mockTrigger}
        getValues={mockGetValues}
      />
    );

    expect(screen.getByTestId('label-start-date-datepicker')).toHaveTextContent(
      'common.period.start'
    );
    expect(screen.getByTestId('label-end-date-datepicker')).toHaveTextContent('common.period.end');
  });

  it('chama trigger para ambos os campos quando datas são selecionadas', () => {
    mockGetValues.mockReturnValue({
      start: '2025-08-08T00:00:00.000Z',
      end: '2025-08-09T00:00:00.000Z',
    });

    render(
      <DateRangePicker
        startFieldName="start"
        endFieldName="end"
        control={mockControl}
        trigger={mockTrigger}
        getValues={mockGetValues}
      />
    );

    screen.getByTestId('change-start-date-datepicker').click();
    screen.getByTestId('change-end-date-datepicker').click();

    act(() => {
      vi.runAllTimers();
    });

    expect(mockTrigger).toHaveBeenCalledWith(['start', 'end']);
  });

  it('não chama trigger se campos não estiverem preenchidos', () => {
    mockGetValues.mockReturnValue({
      start: null,
      end: null,
    });

    render(
      <DateRangePicker
        startFieldName="start"
        endFieldName="end"
        control={mockControl}
        trigger={mockTrigger}
        getValues={mockGetValues}
      />
    );

    screen.getByTestId('change-start-date-datepicker').click();

    act(() => {
      vi.runAllTimers();
    });

    expect(mockTrigger).not.toHaveBeenCalled();
  });
});

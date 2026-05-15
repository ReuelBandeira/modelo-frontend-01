import { render, screen, fireEvent, act } from '@testing-library/react';
import { AutoScrollButton } from '.';
import { vi } from 'vitest';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe('AutoScrollButton', () => {
  let mockContainer: HTMLDivElement;
  let scrollHandler: () => void;

  beforeEach(() => {
    scrollHandler = vi.fn();
    mockContainer = {
      scrollTop: 0,
      clientHeight: 100,
      scrollHeight: 500,
      addEventListener: vi.fn((event, cb) => {
        if (event === 'scroll') {
          scrollHandler = cb as () => void;
        }
      }),
      removeEventListener: vi.fn(),
      scrollTo: vi.fn(),
    } as unknown as HTMLDivElement;
  });

  it('deve renderizar e mudar o ícone com base no scroll', () => {
    render(<AutoScrollButton scrollRef={{ current: mockContainer }} />);

    expect(screen.getByTestId('KeyboardArrowDownIcon')).toBeInTheDocument();

    act(() => {
      mockContainer.scrollTop = 400;
      scrollHandler();
    });

    expect(screen.getByTestId('KeyboardArrowUpIcon')).toBeInTheDocument();
  });

  it('deve rolar para o final quando clicado no modo "scroll down"', () => {
    render(<AutoScrollButton scrollRef={{ current: mockContainer }} />);

    fireEvent.click(screen.getByRole('button'));

    expect(mockContainer.scrollTo).toHaveBeenCalledWith({
      top: mockContainer.scrollHeight,
      behavior: 'smooth',
    });
  });
});

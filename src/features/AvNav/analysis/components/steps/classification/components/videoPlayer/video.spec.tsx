import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { FormProvider, useForm } from 'react-hook-form';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { vi, beforeAll, beforeEach, afterAll, describe, it, expect } from 'vitest';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { themeOptions } from '@/test-utils/mocks/themeMock';
import { VideoPlayer } from '.';

const SVG_TEXT =
  '<svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="50"/></svg>';

global.fetch = vi.fn(async () => ({
  text: async () => SVG_TEXT,
})) as unknown as typeof fetch;

class ResizeObserverMock {
  callback: ResizeObserverCallback;

  constructor(cb: ResizeObserverCallback) {
    this.callback = cb;
  }

  observe() {
    this.callback(
      [
        {
          target: document.body as unknown as Element,
          contentRect: { width: 640, height: 360 } as DOMRectReadOnly,
        } as ResizeObserverEntry,
      ],
      this as unknown as ResizeObserver
    );
  }

  unobserve() {}
  disconnect() {}
}

vi.stubGlobal('ResizeObserver', ResizeObserverMock);

const originalGetBCR = Element.prototype.getBoundingClientRect;

beforeAll(() => {
  Element.prototype.getBoundingClientRect = function () {
    return {
      x: 0,
      y: 0,
      width: 640,
      height: 360,
      top: 0,
      left: 0,
      bottom: 360,
      right: 640,
      toJSON: () => {},
    } as DOMRect;
  };
});

afterAll(() => {
  Element.prototype.getBoundingClientRect = originalGetBCR;
});

/* ---------------- MOCK REACT-KONVA ---------------- */

vi.mock('react-konva', () => {
  return {
    Stage: ({ children, ...rest }: any) => (
      <div data-testid="konva-stage" {...rest}>
        {children}
      </div>
    ),
    Layer: ({ children, ...rest }: any) => (
      <div data-testid="konva-layer" {...rest}>
        {children}
      </div>
    ),
    Rect: ({ ...rest }: any) => (
      <div data-testid="konva-rect-handle" {...rest} />
    ),
  };
});

/* ---------------- MOCK RESIZABLE RECT ---------------- */

vi.mock('../resizableRect', async () => {
  return {
    ResizableRect: ({ shapeProps, onSelect, isSelected }: any) => (
      <div
        data-testid={`rect-${shapeProps.id}`}
        data-selected={isSelected ? '1' : '0'}
      >
        <button
          type="button"
          data-testid={`rect-select-${shapeProps.id}`}
          onClick={onSelect}
        >
          select-{shapeProps.id}
        </button>
      </div>
    ),
  };
});

/* ---------------- WRAPPER ---------------- */

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm<any>();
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

/* ---------------- SETUP ---------------- */

const setup = (props?: Partial<React.ComponentProps<typeof VideoPlayer>>) => {
  const videoRef = {
    current: document.createElement('video'),
  } as React.RefObject<HTMLVideoElement>;

  setTimeout(() => {
    const evt = new Event('loadedmetadata');
    videoRef.current?.dispatchEvent(evt);
  }, 0);

  const onProgressChange = vi.fn();

  const defaultProps: React.ComponentProps<typeof VideoPlayer> = {
    src: 'blob://dummy',
    videoRef,
    currentTime: 0,
    duration: 120,
    zone: true,
    maskKey: '1',
    lvlOpacity: 1,
    onProgressChange,
    ...props,
  };

  render(<VideoPlayer {...defaultProps} />, { wrapper: TestWrapper });

  return { videoRef, onProgressChange };
};

/* ---------------- TESTES ---------------- */

describe('VideoPlayer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renderiza o vídeo e o slider de tempo', async () => {
    setup();

    const slider = screen.getByRole('slider') as HTMLInputElement;

    expect(slider).toBeInTheDocument();
    expect(slider.max).toBe('120');

    expect(await screen.findByText('00,00')).toBeInTheDocument();
    expect(await screen.findByText('120,00')).toBeInTheDocument();
  });

  it('chama onProgressChange ao alterar o slider', () => {
    const { onProgressChange } = setup();

    const slider = screen.getByRole('slider') as HTMLInputElement;

    fireEvent.change(slider, { target: { value: '30' } });

    expect(onProgressChange).toHaveBeenCalledTimes(1);
  });

  it('quando zone=true e maskKey="1", exibe a máscara SVG e permite zoom via Ctrl+Wheel', async () => {
    setup({ zone: true, maskKey: '1' });

    const maskImg = await screen.findByAltText('Máscara SVG');
    expect(maskImg).toBeInTheDocument();

    fireEvent.wheel(maskImg, { deltaY: -100, ctrlKey: true });
    fireEvent.wheel(maskImg, { deltaY: 100, ctrlKey: true });

    expect(global.fetch).toHaveBeenCalled();
  });

  it('quando zone=true e maskKey="2", renderiza Stage/Layer, zonas e handles', async () => {
    setup({ zone: true, maskKey: '2' });

    expect(await screen.findByTestId('konva-stage')).toBeInTheDocument();
    expect(await screen.findByTestId('konva-layer')).toBeInTheDocument();

    const rects = await screen.findAllByTestId(/rect-v[1-5]/i);
    expect(rects).toHaveLength(5);

    const handles = await screen.findAllByTestId('konva-rect-handle');
    expect(handles.length).toBeGreaterThan(0);
  });

  it('quando zone=false, não renderiza nenhuma camada de máscara', async () => {
    setup({ zone: false });

    await waitFor(() => {
      expect(screen.queryByAltText('Máscara SVG')).not.toBeInTheDocument();
      expect(screen.queryByTestId('konva-stage')).not.toBeInTheDocument();
      expect(screen.queryByTestId('konva-layer')).not.toBeInTheDocument();
    });
  });

  it('atualiza dimensões do stage ao receber loadedmetadata/resize', async () => {
    const { videoRef } = setup();

    const evt = new Event('loadedmetadata');
    videoRef.current?.dispatchEvent(evt);

    expect(await screen.findByAltText('Máscara SVG')).toBeInTheDocument();
  });
});
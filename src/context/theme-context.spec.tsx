import { renderHook, act } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach, afterEach, type Mock } from 'vitest';

import { ThemeProvider, useThemeContext } from './ThemeContext';

describe('ThemeContext', () => {
  const getItemSpy = vi.spyOn(window.localStorage, 'getItem');
  const setItemSpy = vi.spyOn(window.localStorage, 'setItem');

  let dispatchEventSpy: Mock;

  beforeEach(() => {
    vi.clearAllMocks();
    getItemSpy.mockReturnValue(null);

    dispatchEventSpy = vi.fn();
    vi.spyOn(window, 'dispatchEvent').mockImplementation(dispatchEventSpy);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <ThemeProvider>{children}</ThemeProvider>
  );

  it('deve iniciar em modo escuro (dark mode) se o localStorage tiver "dark"', () => {
    getItemSpy.mockReturnValue('dark');

    const { result } = renderHook(() => useThemeContext(), { wrapper });

    expect(result.current.isDarkMode).toBe(true);
    expect(getItemSpy).toHaveBeenCalledWith('theme');
  });

  it('deve iniciar em modo claro (light mode) se o localStorage não tiver "dark"', () => {
    getItemSpy.mockReturnValue('light');

    const { result } = renderHook(() => useThemeContext(), { wrapper });

    expect(result.current.isDarkMode).toBe(false);
  });

  it('deve trocar o tema, atualizar o localStorage e disparar um evento ao chamar toggleTheme', () => {
    getItemSpy.mockReturnValue('light');
    const { result } = renderHook(() => useThemeContext(), { wrapper });

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.isDarkMode).toBe(true);
    expect(setItemSpy).toHaveBeenCalledWith('theme', 'dark');
    expect(dispatchEventSpy).toHaveBeenCalled();
    expect((dispatchEventSpy.mock.calls[0][0] as CustomEvent).detail).toBe(true);
  });

  it('deve atualizar o estado do tema quando um evento "themeChange" é disparado na window', () => {
    getItemSpy.mockReturnValue('light');
    const { result } = renderHook(() => useThemeContext(), { wrapper });

    expect(result.current.isDarkMode).toBe(false);

    act(() => {
      window.dispatchEvent(new CustomEvent('themeChange', { detail: true }));
    });

    expect(result.current.isDarkMode).toBe(false);
  });
});

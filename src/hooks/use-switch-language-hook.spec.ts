import { renderHook, act } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import useSwitchLanguage from './useSwitchLanguageHook';

import i18n from '@/i18n';

vi.mock('@/i18n', () => ({
  default: {
    changeLanguage: vi.fn(),
  },
}));

describe('useSwitchLanguage Hook', () => {
  it('deve chamar i18n.changeLanguage com o idioma fornecido', () => {
    const languageToSet = 'en';
    const { result } = renderHook(() => useSwitchLanguage());

    act(() => {
      result.current.switchAllLanguages(languageToSet);
    });

    expect(i18n.changeLanguage).toHaveBeenCalledTimes(1);

    expect(i18n.changeLanguage).toHaveBeenCalledWith(languageToSet);
  });
});

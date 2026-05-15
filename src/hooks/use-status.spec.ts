import { renderHook } from '@testing-library/react';
import { useStatus } from './useStatus';
import { vi } from 'vitest';

// Mock do react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key, // Apenas retorna a chave para simplificar
  }),
}));

describe('useStatus', () => {
  it('deve retornar o objeto STATUS_CRONO com as chaves corretas traduzidas', () => {
    const { result } = renderHook(() => useStatus());

    expect(result.current.STATUS_CRONO).toEqual({
      1: 'common.statusLabel.collectData',
      2: 'common.statusLabel.inCollection',
      3: 'common.statusLabel.approved',
      4: 'common.statusLabel.failed',
      5: 'common.statusLabel.canceled',
      6: 'common.statusLabel.awaitingApproval',
      7: 'common.statusLabel.overdueCollection',
      8: 'common.statusLabel.overdueValidation',
      9: 'common.statusLabel.obsolete',
    });
  });
});

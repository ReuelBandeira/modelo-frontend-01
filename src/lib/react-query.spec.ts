import { describe, expect, it } from 'vitest';
import { QueryClient } from '@tanstack/react-query';
import { queryClient } from './react-query';

describe('Query Client', () => {
  it('deve ser uma instância de QueryClient', () => {
    expect(queryClient).toBeInstanceOf(QueryClient);
  });
});

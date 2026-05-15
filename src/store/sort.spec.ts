import { describe, it, expect, beforeEach } from 'vitest';
import { useSortStore } from './sort';
import type { RequestResponse } from '@/features/Requests/types/requests';
import type { CollectionResponse } from '@/features/Collections/types/collections';

describe('useSortStore', () => {
  beforeEach(() => {
    useSortStore.setState({ sortOrder: 'desc' });
  });

  it('deve iniciar com sortOrder "desc"', () => {
    expect(useSortStore.getState().sortOrder).toBe('desc');
  });

  it('deve alternar entre "asc" e "desc"', () => {
    const { toggleSortOrder } = useSortStore.getState();

    toggleSortOrder();
    expect(useSortStore.getState().sortOrder).toBe('asc');

    toggleSortOrder();
    expect(useSortStore.getState().sortOrder).toBe('desc');
  });

  it('deve ordenar uma lista de RequestResponse por string', () => {
    const requests: RequestResponse[] = [
      {
        cronProduct: 'Zebra',
        cronId: 1,
        cronLob: 0,
        workInstructionNumber: 0,
        workInstructionDoc: 0,
        cronStudyReview: '',
        cronUserId: 0,
        cronOwnerId: 0,
        cronStatus: 0,
        cronStatusCollect: 0,
        createdAt: '',
        cronDeadLine: '',
        owner: 0,
      },
      {
        cronProduct: 'Apple',
        cronId: 2,
        cronLob: 0,
        workInstructionNumber: 0,
        workInstructionDoc: 0,
        cronStudyReview: '',
        cronUserId: 0,
        cronOwnerId: 0,
        cronStatus: 0,
        cronStatusCollect: 0,
        createdAt: '',
        cronDeadLine: '',
        owner: 0,
      },
      {
        cronProduct: 'Monkey',
        cronId: 3,
        cronLob: 0,
        workInstructionNumber: 0,
        workInstructionDoc: 0,
        cronStudyReview: '',
        cronUserId: 0,
        cronOwnerId: 0,
        cronStatus: 0,
        cronStatusCollect: 0,
        createdAt: '',
        cronDeadLine: '',
        owner: 0,
      },
    ];

    const store = useSortStore.getState();
    store.toggleSortOrder(); // asc
    const sortedAsc = store.sortList(requests, 'cronProduct');
    expect(sortedAsc.map((r: CollectionResponse) => r.cronProduct)).toEqual([
      'Apple',
      'Monkey',
      'Zebra',
    ]);

    store.toggleSortOrder(); // desc
    const sortedDesc = store.sortList(requests, 'cronProduct');
    expect(sortedDesc.map((r: CollectionResponse) => r.cronProduct)).toEqual([
      'Zebra',
      'Monkey',
      'Apple',
    ]);
  });

  it('deve ordenar uma lista de CollectionResponse por número', () => {
    const collections: CollectionResponse[] = [
      {
        cronId: 300,
        cronProduct: '',
        cronLob: 0,
        workInstructionNumber: 0,
        workInstructionDoc: 0,
        cronStudyReview: '',
        cronUserId: 0,
        cronOwnerId: 0,
        cronStatus: 0,
        cronStatusCollect: 0,
        createdAt: '',
        cronDeadLine: '',
        owner: 0,
      },
      {
        cronId: 100,
        cronProduct: '',
        cronLob: 0,
        workInstructionNumber: 0,
        workInstructionDoc: 0,
        cronStudyReview: '',
        cronUserId: 0,
        cronOwnerId: 0,
        cronStatus: 0,
        cronStatusCollect: 0,
        createdAt: '',
        cronDeadLine: '',
        owner: 0,
      },
      {
        cronId: 200,
        cronProduct: '',
        cronLob: 0,
        workInstructionNumber: 0,
        workInstructionDoc: 0,
        cronStudyReview: '',
        cronUserId: 0,
        cronOwnerId: 0,
        cronStatus: 0,
        cronStatusCollect: 0,
        createdAt: '',
        cronDeadLine: '',
        owner: 0,
      },
    ];

    const store = useSortStore.getState();
    store.toggleSortOrder(); // asc
    const sortedAsc = store.sortList(collections, 'cronId');
    expect(sortedAsc.map((c: CollectionResponse) => c.cronId)).toEqual([
      100, 200, 300,
    ]);

    store.toggleSortOrder(); // desc
    const sortedDesc = store.sortList(collections, 'cronId');
    expect(sortedDesc.map((c: CollectionResponse) => c.cronId)).toEqual([
      300, 200, 100,
    ]);
  });
});

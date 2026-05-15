import { CollectionResponse } from '@/features/Collections/types/collections';
import { RequestResponse } from '@/features/Requests/types/requests';
import { create } from 'zustand';

interface SortState {
  sortOrder: 'asc' | 'desc';
  toggleSortOrder: () => void;
  sortList: (
    list: RequestResponse[] | CollectionResponse[],
    field: keyof RequestResponse | keyof CollectionResponse
  ) => RequestResponse[] | CollectionResponse[];
}

export const useSortStore = create<SortState>((set, get) => ({
  sortOrder: 'desc',

  toggleSortOrder: () =>
    set((state) => ({
      sortOrder: state.sortOrder === 'asc' ? 'desc' : 'asc',
    })),

  sortList: (list, field) => {
    const { sortOrder } = get();

    return [...list].sort((a, b) => {
      const valueA = a[field];
      const valueB = b[field];

      if (typeof valueA === 'string' && typeof valueB === 'string') {
        return sortOrder === 'asc'
          ? valueA.localeCompare(valueB)
          : valueB.localeCompare(valueA);
      }

      if (typeof valueA === 'number' && typeof valueB === 'number') {
        return sortOrder === 'asc' ? valueA - valueB : valueB - valueA;
      }

      return 0;
    });
  },
}));

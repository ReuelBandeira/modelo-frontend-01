import { create } from 'zustand';
import BigNumber from 'bignumber.js';

type RangeStore = {
  valuesMap: Record<string, BigNumber>;
  setValues: (id: string, values: number[]) => void;
  getValue: (id: string) => BigNumber | undefined;
  clear: () => void;

  posts: number[];
  setPosts: (newPosts: number[]) => void;
  resetPosts: () => void;
};

export const useRangeStore = create<RangeStore>((set, get) => ({
  valuesMap: {},
  posts: [],

  setPosts: (newPosts) => set(() => ({ posts: newPosts })),
  resetPosts: () => set(() => ({ posts: [] })),

  setValues: (id, values) => {
    let range = new BigNumber(0);

    if (values.length > 0) {
      const max = BigNumber.max.apply(null, values);
      const min = BigNumber.min.apply(null, values);
      range = max.minus(min);
    }

    set((state) => ({
      valuesMap: {
        ...state.valuesMap,
        [id]: range,
      },
    }));
  },

  getValue: (id) => get().valuesMap[id],

  clear: () => set({ valuesMap: {} }),
}));

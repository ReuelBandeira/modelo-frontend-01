import { create } from 'zustand';
import BigNumber from 'bignumber.js';

type DisposalMedia = {
  min: BigNumber;
  max: BigNumber;
};

type DisposalMediaStore = {
  valuesMap: Record<string, DisposalMedia>;
  setValues: (id: string, values: number[]) => void;
  getValue: (id: string) => DisposalMedia | undefined;
  clear: () => void;
};

export const useDisposalMediaStore = create<DisposalMediaStore>((set, get) => ({
  valuesMap: {},

  setValues: (id, values) => {
    const sum = BigNumber.sum.apply(null, values);
    const media = sum.dividedBy(values.length || 1);

    const result = {
      min: media.multipliedBy(0.9),
      max: media.multipliedBy(1.1),
    };

    set((state) => ({
      valuesMap: {
        ...state.valuesMap,
        [id]: result,
      },
    }));
  },

  getValue: (id) => get().valuesMap[id],

  clear: () => set({ valuesMap: {} }),
}));

import { create } from 'zustand';
import BigNumber from 'bignumber.js';

type PatternDeviationStore = {
  valuesMap: Record<string, BigNumber>;
  setValues: (id: string, values: number[]) => void;
  getValue: (id: string) => BigNumber | undefined;
  clear: () => void;
};

export const usePatternDeviationStore = create<PatternDeviationStore>(
  (set, get) => ({
    valuesMap: {},

    setValues: (id, values) => {
      let result = new BigNumber(0);

      if (values.length > 1) {
        const sum = BigNumber.sum(...values);
        const media = sum.dividedBy(values.length);

        const sumOfSquares = values.reduce((acc, num) => {
          const diff = new BigNumber(num).minus(media);
          return acc.plus(diff.pow(2));
        }, new BigNumber(0));

        const variance = sumOfSquares.dividedBy(values.length - 1);
        result = variance.sqrt();
      }

      set((state) => ({
        valuesMap: {
          ...state.valuesMap,
          [id]: result,
        },
      }));
    },

    getValue: (id) => get().valuesMap[id],

    clear: () => set({ valuesMap: {} }),
  })
);

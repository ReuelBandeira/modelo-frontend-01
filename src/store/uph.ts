import BigNumber from 'bignumber.js';
import { create } from 'zustand';

type UphValues = {
  uph: BigNumber;
  standardizedTime: BigNumber;
};

type UphStore = {
  valuesMap: Record<string, UphValues>;
  setValues: (
    id: string,
    yieldValue: BigNumber,
    effValue: BigNumber,
    qtdPostsValue: BigNumber,
    mean: BigNumber,
    freqValue: BigNumber
  ) => void;
  getValue: (id: string) => UphValues | undefined;
  clear: () => void;
};

export const useUphStore = create<UphStore>((set, get) => ({
  valuesMap: {},
  setValues: (id, yieldValue, effValue, qtdPostsValue, mean, freqValue) => {
    // Tempo médio
    // console.log('mean:', mean);
    // console.log('yield: ', yieldValue);
    // console.log('Effi: ', effValue);
    // console.log('qtdPosts: ', qtdPostsValue);

    if (mean) {
      //Y(s) E(s)
      const es =
        mean && mean.multipliedBy(100 - effValue.toNumber()).dividedBy(100);
      const ys =
        mean &&
        new BigNumber(mean.plus(es))
          .multipliedBy(100 - yieldValue.toNumber())
          .dividedBy(100);
      console.log('es: ', es.toFixed(2));
      console.log('ys: ', ys.toFixed(2));

      //Tempo normalizado
      const standardizedTime = mean && ys && es && mean.plus(ys).plus(es);
      // console.log('standardizedTime: ', standardizedTime);

      const uph =
        standardizedTime &&
        new BigNumber(3600).dividedBy(standardizedTime?.dividedBy(freqValue));
      const newUph = uph.multipliedBy(qtdPostsValue);
      // console.log('uph:', uph);

      //Standard time
      const standardTime = new BigNumber(3600).dividedBy(uph);

      // console.log(uph.toString());

      set((state) => ({
        valuesMap: {
          ...state.valuesMap,
          [id]: {
            uph: newUph.toString() == 'Infinity' ? new BigNumber(0) : uph,
            standardizedTime: standardTime ?? new BigNumber(0),
          },
        },
      }));
    }
  },

  getValue: (id) => {
    return get().valuesMap[id];
  },

  clear: () => set({ valuesMap: {} }),
}));

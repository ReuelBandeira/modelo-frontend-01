import { useUphStore } from '@/store/uph';
import { useEffect } from 'react';
import BigNumber from 'bignumber.js';

export const useUph = (
  id: string,
  values: number[],
  yieldValue: BigNumber,
  effValue: BigNumber,
  qtdPostsValue: BigNumber,
  mean: BigNumber,
  freqValue: BigNumber
) => {
  const setValues = useUphStore((state) => state.setValues);
  const result = useUphStore((state) => state.getValue(id));

  useEffect(() => {
    setValues(id, yieldValue, effValue, qtdPostsValue, mean, freqValue);
  }, [id, JSON.stringify(values), freqValue.toNumber()]);

  return result;
};


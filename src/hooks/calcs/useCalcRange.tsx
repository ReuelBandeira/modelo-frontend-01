import { useEffect } from 'react';
import { useRangeStore } from '@/store/range';

export const useRangeValue = (id: string, values: number[]) => {
  const setValues = useRangeStore((state) => state.setValues);
  const range = useRangeStore((state) => state.getValue(id));

  useEffect(() => {
    setValues(id, values);
  }, [id, JSON.stringify(values)]);

  return range;
};

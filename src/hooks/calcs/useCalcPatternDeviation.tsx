import { useEffect } from 'react';
import { usePatternDeviationStore } from '@/store/patternDeviation';

export const usePatternDeviation = (id: string, values: number[]) => {
  const setValues = usePatternDeviationStore((state) => state.setValues);
  const result = usePatternDeviationStore((state) => state.getValue(id));

  useEffect(() => {
    setValues(id, values);
  }, [id, JSON.stringify(values)]);

  return result;
};
import { useEffect } from 'react';
import { useDisposalMediaStore } from '@/store/disposalMedia';

export const useDisposalMedia = (id: string, values: number[]) => {
  const setValues = useDisposalMediaStore((state) => state.setValues);
  const result = useDisposalMediaStore((state) => state.getValue(id));

  useEffect(() => {
    setValues(id, values);
  }, [id, JSON.stringify(values)]);

  return result;
};

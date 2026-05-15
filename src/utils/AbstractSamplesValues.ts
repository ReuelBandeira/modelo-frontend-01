import { Samples } from '@/features/Requests/types/workinstructions';

export function AbstractSamplesValues(values: Samples[]) {
  return values.map((s) => s.samValue).filter((v): v is number => v !== null);
}

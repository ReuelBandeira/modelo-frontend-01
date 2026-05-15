import { useEffect } from 'react';
import BigNumber from 'bignumber.js';
import { useRangeStore } from '@/store/range';
import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';

export function useValidateAmplitudesOnLoad(
  collect: GetCronoanalysisContent | undefined
) {
  const setPosts = useRangeStore((state) => state.setPosts);

  useEffect(() => {
    if (!collect?.workInstructions) return;

    const exceedingPosts: number[] = [];

    collect.workInstructions.forEach((instruction, index) => {

      const range = new BigNumber(instruction.workAmplitude);
      if (range.isGreaterThan(3)) {
        exceedingPosts.push(index);
      }
    });

    setPosts(exceedingPosts);
  }, [collect]);
}

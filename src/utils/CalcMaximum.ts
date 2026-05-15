import BigNumber from 'bignumber.js';

type CalcMaximumProps = {
  values: number[];
};

export function CalcMaximum({ values }: CalcMaximumProps) {
  if(values.length === 0) return 0;
  return BigNumber.max.apply(null, values);
}

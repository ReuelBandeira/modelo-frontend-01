import BigNumber from 'bignumber.js';

type CalcMinimumProps = {
  values: number[];
};

export function CalcMinimum({ values }: CalcMinimumProps) {
  if (values.length === 0) return 0;
  return BigNumber.min.apply(null, values);
}

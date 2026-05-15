import BigNumber from "bignumber.js";

  type CalcRangeProps = {
  values: number[];
};

export function CalcRange({ values }: CalcRangeProps) {
  if (values.length === 0) return 0;
  const max = BigNumber.max.apply(null, values);
  const min = BigNumber.min.apply(null, values);
  return max.minus(min);
}

import BigNumber from "bignumber.js";

type CalcInternalMediaProps = {
  values: number[];
};

export function CalcDisposalMedia({ values }: CalcInternalMediaProps) {
  const sum = BigNumber.sum.apply(null, values);
  const media = sum.dividedBy(values.length);

  const min = media.multipliedBy(0.9);
  const max = media.multipliedBy(1.1);

  return {min, max};
}

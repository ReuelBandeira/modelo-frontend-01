import BigNumber from "bignumber.js";

type CalcInternalMediaProps = {
  values: number[];
};

export function CalcInternalMedia({ values }: CalcInternalMediaProps) {
  // if (values.length <= 2) return new BigNumber(0);
  if (values.length <= 0) return new BigNumber(0);

  // const max = BigNumber.max.apply(null, values);
  // const min = BigNumber.min.apply(null, values);

  // const internalValues = [...values];

  // const minIndex = internalValues.indexOf(min.toNumber());
  // if (minIndex !== -1) {
  //   internalValues.splice(minIndex, 1);
  // }

  // const maxIndex = internalValues.indexOf(max.toNumber());
  // if (maxIndex !== -1) {
  //   internalValues.splice(maxIndex, 1);
  // }

  
  const sum = BigNumber.sum.apply(null, values);
  const internalMedia = sum.dividedBy(values.length);

  return new BigNumber(internalMedia);
}

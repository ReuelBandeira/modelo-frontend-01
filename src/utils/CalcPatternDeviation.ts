import BigNumber from 'bignumber.js';

type CalcPatternDeviationProps = {
  values: number[];
};

export function CalcPatternDeviation({ values }: CalcPatternDeviationProps) {
  if (values.length <= 1) return new BigNumber(0);

  const sum = BigNumber.sum(...values);
  const media = sum.dividedBy(values.length);

  const sumOfSquares = values.reduce((acc, num) => {
    const diff = new BigNumber(num).minus(media);
    return acc.plus(diff.pow(2));
  }, new BigNumber(0));

  const variance = sumOfSquares.dividedBy(values.length - 1);
  return variance.sqrt();
}
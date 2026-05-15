import { CalcDisposalMedia } from "../CalcDisposalMedia";

describe('CalcDisposalMedia', () => {
  it('should return the min and max', () => {
    const { min, max } = CalcDisposalMedia({
      values: [
        10.6, 10.5, 13.2, 12.6, 14.5, 10.9, 10.3, 11.6, 13.4, 12.6, 14.6, 10.6,
      ],
    });
    expect({min: Number(min.toFixed(4)), max: Number(max.toFixed(4))}).toEqual({ min: 10.9050, max: 13.3283});
  });
});

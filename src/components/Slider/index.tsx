import { Slider } from '@mui/material';
import * as S from './styles';

interface Props {
  value: number | number[];
  handleChange: (event: Event, newValue: number | number[], active: number) => void;
  disable: boolean;
}

export default function SliderAvnav({ value, handleChange, disable = false }: Props) {
  return (
    <S.Wrapper>
      <Slider
        disabled={disable}
        aria-label="Volume"
        min={0.4}
        max={0.8}
        step={0.1}
        value={value}
        onChange={handleChange}
      />
    </S.Wrapper>
  );
}

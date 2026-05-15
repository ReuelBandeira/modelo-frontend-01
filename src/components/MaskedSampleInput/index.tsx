// components/IMaskedSampleInput.tsx
import { IMaskInput } from 'react-imask';
import { forwardRef } from 'react';

interface MaskedSampleInputProps {
  mask: string;
  name: string;
  onAccept: (value: string, mask: any) => void;
  decimalSeparator: string;
}

export const MaskedSampleInput = forwardRef<HTMLInputElement, MaskedSampleInputProps>(
  function MaskedSampleInput(props, ref) {
    const { onAccept, decimalSeparator, ...other } = props;

    return (
      <IMaskInput
        {...other}
        mask={Number}
        radix={decimalSeparator}
        // scale={2}
        thousandsSeparator=''
        // padFractionalZeros={false}
        // normalizeZeros={true}
        inputRef={ref}
        onAccept={(value, mask) => onAccept(value, mask)}
        // overwrite
        unmask="typed"
      />
    );
  }
);

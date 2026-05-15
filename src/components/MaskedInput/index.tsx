// components/MaskedTextField.tsx
import { IMaskInput } from 'react-imask';
import { forwardRef } from 'react';

interface MaskedInputProps {
  mask: string;
  onAccept: (value: string, mask: any) => void;
  name: string;
}

// forwardRef para suportar integração com MUI
export const MaskedInput = forwardRef<HTMLInputElement, MaskedInputProps>(
  function MaskedInput(props, ref) {
    const { onAccept, ...other } = props;

    return (
      <IMaskInput
        {...other}
        inputRef={ref}
        onAccept={(value, mask) => onAccept(value, mask)}
        overwrite
      />
    );
  }
);
    
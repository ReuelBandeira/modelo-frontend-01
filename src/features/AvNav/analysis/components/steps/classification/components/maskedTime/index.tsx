import React from 'react';
import BigNumber from 'bignumber.js';

type Props = {
  name: string;
  onAccept: (value: string) => void;
};

export const MaskedTimeInput = React.forwardRef<HTMLInputElement, Props>(
  ({ onAccept, ...rest }, ref) => {
    return (
      <input
        {...rest}
        ref={ref}
        onChange={(e) => {
          const raw = e.target.value.replace(/[^\d]/g, '');

          if (!raw) {
            onAccept('');
            return;
          }

          const digits = raw.slice(0, 8);

          let formatted = '';

          if (digits.length <= 2) {
            const decimalPart = digits.padStart(2, '0');
            formatted = `00.${decimalPart}`;
          } else {
            const intPart = digits.slice(0, digits.length - 2);
            const decimalPart = digits.slice(-2);

            const intFormatted = String(parseInt(intPart, 10)).padStart(2, '0');

            formatted = `${intFormatted}.${decimalPart}`;
          }

          onAccept(formatted);
        }}
        onBlur={(e) => {
          const value = e.target.value.replace(',', '.');
          const num = new BigNumber(value);

          if (num.isNaN()) {
            onAccept('');
          } else {
            const fixed = num.toFixed(2);

            const [intPart, decimalPart] = fixed.split('.');

            const formattedInt = intPart.padStart(2, '0');

            onAccept(`${formattedInt}.${decimalPart}`);
          }
        }}
      />
    );
  }
);

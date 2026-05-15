import { CloseIcon } from '@/assets/icons/close';
import {
  FormControl as FormControlBase,
  FormHelperText,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  OutlinedInputProps as OutlinedInputBaseProps,
  Tooltip,
} from '@mui/material';
import { TriangleAlert } from 'lucide-react';

import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import styled, { css } from 'styled-components';

interface InputProps<T extends FieldValues> extends OutlinedInputBaseProps {
  label: string;
  control: Control<T>;
  controlName: Path<T>;
  hideError?: boolean;
  controlId?: string;
  size?: 'small' | 'medium';
  onInputChange?: (value: string) => void;
  startAdornmentConditionValue?: boolean;
  endAdornmentConditionValue?: boolean;
  hasAdornmentError?: boolean;
  hasCleanButton?: boolean;
  formType?: 'register' | 'filter';
  formatData?: {
    pattern: RegExp;
  };
}

const HandleErrorMessageSpace = css`
  &:has(.Mui-error) {
    margin-bottom: 0.5rem;
  }

  &:not(:has(.Mui-error)) {
    margin-bottom: 1.6625rem;
  }
`;

type FormControlType = {
  $type: 'register' | 'filter';
};

export const FormControl = styled(FormControlBase)<FormControlType>`
  ${({ $type }) => $type === 'register' && HandleErrorMessageSpace}

  & p.Mui-error {
    font-size: 0.75rem;
    font-weight: 700;
    line-height: 130%;
    margin-left: 1rem;
  }

  input[type='number']::-webkit-inner-spin-button,
  input[type='number']::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
`;

export function Input<T extends FieldValues>({
  id,
  controlId,
  label,
  control,
  controlName,
  hideError = false,
  size = 'medium',
  onInputChange,
  startAdornmentConditionValue = false,
  endAdornmentConditionValue = false,
  hasAdornmentError = false,
  hasCleanButton = false,
  formType = 'register',
  disabled,
  formatData,
  ...rest
}: InputProps<T>) {
  const { t } = useTranslation();
  return (
    <Controller
      name={controlName}
      control={control}
      render={({ field, fieldState }) => (
        <FormControl
          id={controlId}
          error={fieldState.invalid}
          fullWidth
          size={size}
          $type={formType}
          disabled={disabled}
        >
          <InputLabel htmlFor={id} shrink={!!field.value || undefined}>
            {t(label)}
          </InputLabel>
          <OutlinedInput
            {...rest}
            {...field}
            onChange={(event) => {
              if (formatData) {
                let value = event.target.value;
                value = value.replace(formatData.pattern, '');

                const newEvent = { ...event, target: { ...event.target, value: value } };
                onInputChange && onInputChange(value);
                field.onChange(newEvent);
              } else {
                onInputChange && onInputChange(event.target.value);
                field.onChange(event);
              }
            }}
            id={id}
            label={t(label)}
            startAdornment={
              startAdornmentConditionValue
                ? field.value
                  ? rest.startAdornment
                  : undefined
                : rest.startAdornment
            }
            endAdornment={
              hasCleanButton && field.value ? (
                <InputAdornment position="end">
                  <CloseIcon onClick={() => field.onChange('')} />
                </InputAdornment>
              ) : hasAdornmentError && fieldState.error ? (
                <InputAdornment position="end">
                  <Tooltip title={t(fieldState.error?.message as string)}>
                    <TriangleAlert stroke="#FF6A73" />
                  </Tooltip>
                </InputAdornment>
              ) : endAdornmentConditionValue ? (
                field.value ? (
                  rest.endAdornment
                ) : undefined
              ) : (
                rest.endAdornment
              )
            }
          />
          {fieldState.error && !hideError && (
            <FormHelperText>{t(fieldState.error?.message as string)}</FormHelperText>
          )}
        </FormControl>
      )}
    />
  );
}

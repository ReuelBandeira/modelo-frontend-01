import {
  FormControl as FormControlBase,
  FormHelperText,
  InputAdornment,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select as SelectBase,
  SelectProps as SelectBaseProps,
  Tooltip,
} from '@mui/material';

import { FilterProps } from '@/@types/filter';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import styled, { css } from 'styled-components';
import { TriangleAlert } from 'lucide-react';

type SelectProps<T extends FieldValues> = {
  label: string;
  options: FilterProps[];
  control: Control<T>;
  controlName: Path<T>;
  size?: 'small' | 'medium';
  hideError?: boolean;
  controlId?: string;
  maxWidth?: string;
  formType?: 'register' | 'filter';
  hasAdornmentError?: boolean;
  endAdornmentConditionValue?: boolean;
  readOnlyView?: boolean;
} & SelectBaseProps;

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
  $hasError: boolean;
};

export const FormControl = styled(FormControlBase)<FormControlType>`
  ${({ $type, $hasError }) =>
    $type === 'register' &&
    css`
      margin-bottom: ${$hasError ? HandleErrorMessageSpace : '0rem'};
    `}

  & p.Mui-error {
    font-size: 0.75rem;
    font-weight: 700;
    line-height: 130%;
    margin-left: 1rem;
  }
`;

export function Select<T extends FieldValues>({
  id,
  controlId,
  label,
  control,
  options,
  controlName,
  size = 'medium',
  hideError = false,
  maxWidth,
  formType = 'register',
  hasAdornmentError = false,
  endAdornmentConditionValue = false,
  disabled,
  readOnlyView,
  ...rest
}: SelectProps<T>) {
  const { t } = useTranslation();

  return (
    <Controller
      name={controlName}
      control={control}
      render={({ field, fieldState }) => (
        <FormControl
          $hasError={fieldState.invalid && !hideError}
          error={fieldState.invalid}
          id={controlId}
          fullWidth
          size={size}
          sx={{ maxWidth }}
          $type={formType}
          disabled={disabled}
        >
          <InputLabel id={id}>{t(label)}</InputLabel>
          <SelectBase
            {...field}
            {...rest}
            id={id}
            onChange={(event) => {
              if (!readOnlyView) field.onChange(event);
            }}
            input={
              <OutlinedInput
                label={t(label)}
                endAdornment={
                  hasAdornmentError && fieldState.error ? (
                    <InputAdornment position="start">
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
            }
            // value={field.value}
            value={Array.isArray(field.value) ? (field.value[0] ?? '') : field.value}
          >
            {options.map((name) => (
              <MenuItem key={name.value} value={name.value}>
                {t(name.text)}
              </MenuItem>
            ))}
          </SelectBase>
          {fieldState.error && !hideError && (
            <FormHelperText>{t(fieldState.error?.message as string)}</FormHelperText>
          )}
        </FormControl>
      )}
    />
  );
}

import { TextField as TextFieldBase, TextFieldProps as TextFieldPropsBase } from '@mui/material';

import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';

export type TextareaProps<T extends FieldValues> = {
  label: string;
  control: Control<T>;
  controlName: Path<T>;
  characterCount?: { max: number };
  formatData?: {
    pattern: RegExp;
  };
} & TextFieldPropsBase;

export const TextField = styled(TextFieldBase)`
  & p.Mui-error {
    font-size: 0.75rem;
    font-weight: 700;
    line-height: 130%;
    margin-left: 1rem;
  }
  &:has(.Mui-error) {
    margin-bottom: 0.5rem;
  }

  &:not(:has(.Mui-error)) {
    margin-bottom: 1.6625rem;
  }
`;

export const TextHelperCount = styled.span`
  font-family: 'Inter', serif;
  font-weight: 400;
  font-size: 0.675rem;
  line-height: 0.8125rem;
  color: #454545;

  position: absolute;
  bottom: -16px;
  right: 0px;
`;

export function Textarea<T extends FieldValues>({
  label,
  control,
  controlName,
  characterCount,
  formatData,
  ...rest
}: TextareaProps<T>) {
  const { t } = useTranslation();

  return (
    <Controller
      name={controlName}
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          {...rest}
          onChange={(event) => {
            if (formatData) {
              let value = event.target.value;
              value = value.replace(formatData.pattern, '');

              const newEvent = { ...event, target: { ...event.target, value: value } };
              field.onChange(newEvent);
            } else {
              field.onChange(event);
            }
          }}
          multiline
          fullWidth
          error={fieldState.invalid}
          label={t(label)}
          variant="outlined"
          helperText={fieldState.error ? t(fieldState.error?.message as string) : undefined}
          slotProps={{
            htmlInput: {
              maxLength: characterCount ? characterCount.max : undefined,
            },
            input: {
              endAdornment: characterCount ? (
                <TextHelperCount>
                  {field?.value?.length}/{characterCount?.max}
                </TextHelperCount>
              ) : null,
            },
          }}
        />
      )}
    />
  );
}

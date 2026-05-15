import { Autocomplete, MenuItem, TextFieldProps as TextFieldPropsBase } from '@mui/material';

import { FilterProps } from '@/@types/filter';
import { ButtonsEnum } from '@/enums/button';
import { FeedbacksEnum } from '@/enums/feedback';
import { useMemo } from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import {
  Checkbox,
  ChipItem,
  CleanButton,
  CleanContainer,
  Divider,
  ListItemText,
  MoreItemsChip,
  TextField,
} from './styles';

type SelectProps<T extends FieldValues> = {
  label: string;
  options: FilterProps[];
  control: Control<T>;
  controlName: Path<T>;
  canShowTags?: boolean;
  size?: 'small' | 'medium';
  controlId?: string;
  onChangeAutocomplete?: (
    values: Array<string | number>,
    options?: FilterProps[]
  ) => void;
} & TextFieldPropsBase;

export function SelectMultiple<T extends FieldValues>({
  label,
  control,
  options,
  controlName,
  canShowTags = true,
  disabled,
  onChangeAutocomplete,
  ...rest
}: SelectProps<T>) {
  const { t } = useTranslation();

  const autocompleteOptions = useMemo(() => {
    if (options.length === 0) return [];
    return [
      { value: '__CLEAN_BUTTON__', text: '' },
      { value: '__DIVIDER__', text: '' },
      ...options,
    ];
  }, [options]);

  return (
    <Controller
      name={controlName}
      control={control}
      render={({ field, fieldState }) => (
        <Autocomplete
          multiple
          fullWidth
          onChange={(_, value) => {
          const selectedOptions: any = value.filter(
            (opt) => opt.value !== '__CLEAN_BUTTON__' && opt.value !== '__DIVIDER__'
          );

          const values = selectedOptions.map((option: any) => option.value);

          field.onChange(values);

          onChangeAutocomplete?.(values, selectedOptions);
        }}
          onBlur={field.onBlur}
          options={autocompleteOptions}
          disableCloseOnSelect
          disableClearable
          disabled={disabled}
          getOptionLabel={(option) => option.text}
          noOptionsText={t(FeedbacksEnum.NoOptions)}
          value={
            field.value ? options.filter((option) => field.value.includes(option.value)) : undefined
          }
          renderTags={(value, getTagProps) => {
            if (canShowTags)
              return (
                <>
                  {value.length > 0 && (
                    <ChipItem {...getTagProps({ index: 0 })} label={value[0].text} />
                  )}
                  {value.length > 1 && <MoreItemsChip label="..." size="medium" />}
                </>
              );

            return undefined;
          }}
          renderOption={(props, option) => {
            const { key, ...optionProps } = props;

            if (option.value === '__CLEAN_BUTTON__')
              return (
                <CleanContainer key="clean-button">
                  <CleanButton onClick={() => field.onChange([])}>
                    {t(ButtonsEnum.CleanFilter)}
                  </CleanButton>
                </CleanContainer>
              );

            if (option.value === '__DIVIDER__') return <Divider key="divider" />;

            return (
              <MenuItem key={key} value={option.value} {...optionProps}>
                <Checkbox checked={field.value.includes(option.value)} />
                <ListItemText primary={option.text} />
              </MenuItem>
            );
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              {...rest}
              fullWidth
              error={fieldState.invalid}
              label={t(label)}
              variant="outlined"
              helperText={fieldState.error ? t(fieldState.error?.message as string) : undefined}
            />
          )}
        />
      )}
    />
  );
}

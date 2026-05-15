import {
  Autocomplete,
  InputAdornment,
  TextField as TextFieldBase,
  TextFieldProps as TextFieldPropsBase,
} from '@mui/material';
import { FilterProps } from '@/@types/filter';
import CircularProgress from '@mui/material/CircularProgress';
import { UIEvent, useCallback, useEffect, useRef, useState } from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { CloseIcon } from '@/assets/icons/close';

type SelectAutocompleteProps<T extends FieldValues> = {
  label: string;
  options: FilterProps[];
  control: Control<T>;
  controlName: Path<T>;
  noOptionsText: string;
  size?: 'small' | 'medium';
  controlId?: string;
  onInputChange?: (value: string) => void;
  freeSolo?: boolean;
  hasCleanButton?: boolean;
  pagination?: {
    onLoadMore?: () => void;
    hasMoreData?: boolean;
    isLoading?: boolean;
  };
  onChangeAutocomplete?: (value: string | number | undefined) => void;
  formatData?: {
    replace:
      | {
          pattern: RegExp;
          to?: string;
        }
      | {
          pattern: RegExp;
          to?: string;
        }[];
    limitChar?: {
      pattern: RegExp;
      to?: string;
      times: number;
    };
  };
  dependentItem?: string;
} & TextFieldPropsBase;

export const TextField = styled(TextFieldBase)`
  &:has(.Mui-error) {
    margin-bottom: 0.5rem;
  }

  &:not(:has(.Mui-error)) {
    margin-bottom: 1.6625rem;
  }
`;

export function SelectAutocomplete<T extends FieldValues>({
  label,
  control,
  options,
  controlName,
  disabled,
  freeSolo,
  onInputChange,
  pagination,
  onChangeAutocomplete,
  noOptionsText,
  formatData,
  placeholder,
  hasCleanButton = false,
  dependentItem,
  ...rest
}: SelectAutocompleteProps<T>) {
  const { t } = useTranslation();
  const [inputValue, setInputValue] = useState('');

  const handleScroll = useCallback(
    (event: UIEvent<HTMLUListElement, globalThis.UIEvent>) => {
      if (!pagination) return;
      const { hasMoreData = false, isLoading = false, onLoadMore } = pagination;
      const target = event.currentTarget;

      const scrollPosition = target.scrollTop + target.clientHeight;
      const scrollThreshold = target.scrollHeight * 0.8;

      if (scrollPosition > scrollThreshold && hasMoreData && !isLoading && onLoadMore) {
        onLoadMore();
      }
    },
    [pagination]
  );

  return (
    <Controller
      name={controlName}
      control={control}
      render={({ field, fieldState }) => {
        const previousFieldValueRef = useRef<any>(field.value);
        useEffect(() => {
          const option = options.find((opt) => opt.value === field.value);
          const previous = previousFieldValueRef.current;

          if (field.value !== previous && option) {
            setInputValue(option.text);
            previousFieldValueRef.current = field.value;
          }
        }, [field.value, options]);

        const lastValidOptionRef = useRef<FilterProps | null>(null);
        useEffect(() => {
          const matched = options.find((opt) => opt.value === field.value);
          if (matched) {
            lastValidOptionRef.current = matched;
            setInputValue(matched.text);
          }
        }, [field.value]);

        useEffect(() => {
          if (dependentItem === '') {
            field.onChange('');
            setInputValue('');
            field.onBlur();
            onInputChange?.('');
          }
        }, [dependentItem]);

        return (
          <>
          {/* {JSON.stringify(fieldState)} */}
            <Autocomplete
              multiple={false}
              fullWidth
              freeSolo={freeSolo}
              disabled={disabled}
              disableClearable={hasCleanButton}
              filterOptions={(optionsList, state) => {
                const search = state.inputValue.trim().toLowerCase();
                const matchedOptions = optionsList.filter((option) =>
                  option.text.toLowerCase().includes(search)
                );
                if (
                  lastValidOptionRef.current &&
                  lastValidOptionRef.current.text.trim().toLowerCase() === search
                ) {
                  return [lastValidOptionRef.current];
                }
                return matchedOptions;
              }}
              options={options}
              isOptionEqualToValue={(option, value) => option.value === value.value}
              getOptionLabel={(option) => (typeof option === 'string' ? option : option.text)}
              noOptionsText={t(noOptionsText)}
              value={options.find((option) => option.value === field.value) || null}
              inputValue={inputValue}
              onInputChange={(_, value, reason) => {
                let newValue = value;

                if (reason === 'input') {
                  if (formatData) {
                    if (Array.isArray(formatData.replace)) {
                      formatData.replace.forEach((rep) => {
                        newValue = newValue.replace(rep.pattern, rep.to ?? '');
                      });
                    } else {
                      newValue = newValue.replace(
                        formatData.replace.pattern,
                        formatData.replace.to ?? ''
                      );
                    }

                    if (formatData.limitChar) {
                      let count = 0;
                      newValue = newValue.replace(formatData.limitChar.pattern, (match) => {
                        count++;
                        return count <= formatData.limitChar!.times
                          ? match
                          : (formatData.limitChar?.to ?? '');
                      });
                    }
                  }

                  setInputValue(newValue);
                  onInputChange?.(newValue);

                  if (newValue === '') {
                    field.onChange('');
                  }
                }

                if (reason === 'clear') {
                  setInputValue('');
                  field.onChange('');
                  onInputChange?.('');
                }
              }}
              onChange={(_, value) => {
                const selected = typeof value === 'string' ? null : value;
                field.onChange(selected?.value ?? '');
                setInputValue(selected?.text ?? '');
                onChangeAutocomplete?.(selected?.value);
              }}
              onBlur={() => {
                const matched = options.find(
                  (option) => option.text.trim().toLowerCase() === inputValue.trim().toLowerCase()
                );

                if (matched) {
                  field.onChange(matched.value);
                  setInputValue(matched.text);
                  lastValidOptionRef.current = matched;
                  onInputChange?.(matched.text);
                } else if (field.value === '') {
                  field.onChange('');
                  setInputValue('');
                } else if (lastValidOptionRef.current) {
                  setTimeout(() => {
                    field.onChange(lastValidOptionRef.current!.value);
                    setInputValue(lastValidOptionRef.current!.text);
                    onInputChange?.(lastValidOptionRef.current!.text);
                  }, 0);
                } else {
                  field.onChange('');
                  setInputValue('');
                  onInputChange?.('');
                }

                field.onBlur();
              }}
              slotProps={{
                listbox: {
                  onScroll: pagination ? handleScroll : undefined,
                  style: { maxHeight: '300px' },
                },
                clearIndicator: {
                  onClick: () => {
                    field.onChange('');
                    setInputValue('');
                    field.onBlur();
                    onInputChange?.('');
                  },
                },
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  {...rest}
                  fullWidth
                  error={fieldState.invalid}
                  label={t(label)}
                  variant="outlined"
                  placeholder={t(placeholder ?? 'common.feedbacks.searchFor')}
                  helperText={fieldState.invalid ? t('common.validations.required') : ''}
                  slotProps={{
                    input: {
                      ...params.InputProps,
                      endAdornment: (
                        <>
                          {pagination?.isLoading ? (
                            <CircularProgress color="inherit" size={20} />
                          ) : null}

                          {hasCleanButton && !!inputValue && (
                            <span
                              style={{
                                cursor: 'pointer',
                                marginRight: '0.5rem',
                                display: 'flex',
                                alignItems: 'center',
                              }}
                              onClick={() => {
                                field.onChange('');
                                setInputValue('');
                                onInputChange?.('');
                              }}
                            >
                              <InputAdornment position="end">
                                <CloseIcon onClick={() => field.onChange('')} />
                              </InputAdornment>
                            </span>
                          )}

                          {params.InputProps.endAdornment}
                        </>
                      ),
                    },
                  }}

                  // slotProps={{
                  //   input: {
                  //     ...params.InputProps,
                  //     endAdornment: (
                  //       <>
                  //         {pagination?.isLoading ? (
                  //           <CircularProgress color="inherit" size={20} />
                  //         ) : null}
                  //         {params.InputProps.endAdornment}
                  //       </>
                  //     ),
                  //   },
                  // }}
                />
              )}
            />
          </>
        );
      }}
    />
  );
}

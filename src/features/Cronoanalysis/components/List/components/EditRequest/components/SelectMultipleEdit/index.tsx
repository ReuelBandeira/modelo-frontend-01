import { Autocomplete, MenuItem, TextFieldProps as TextFieldPropsBase } from '@mui/material';

import { FilterProps } from '@/@types/filter';
import { ButtonsEnum } from '@/enums/button';
//import { FeedbacksEnum } from '@/enums/feedback';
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

// ... (mantenha os imports)

export function SelectMultipleEdit<T extends FieldValues>({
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

  // 1. Tipamos explicitamente o que é uma opção interna
  const autocompleteOptions = useMemo(() => {
    if (options.length === 0) return [];
    const internalOptions: FilterProps[] = [
      { value: '__CLEAN_BUTTON__', text: '' },
      { value: '__DIVIDER__', text: '' },
      ...options,
    ];
    return internalOptions;
  }, [options]);

  return (
    <Controller
      name={controlName}
      control={control}
      render={({ field, fieldState }) => {
        // Garante que o valor vindo do Hook Form seja um array
        const safeFieldValue = Array.isArray(field.value) ? field.value : [];

        return (
          <Autocomplete<FilterProps, true,true, false> // 2. Definimos <TipoDaOpcao, IsMultiple>
            multiple
            fullWidth
            options={autocompleteOptions}
            disableCloseOnSelect
            disableClearable
            disabled={disabled}
            
            // 3. Comparação robusta de IDs (convertendo para String para evitar conflito number/string)
            isOptionEqualToValue={(option, value) => {
              // Se os valores forem objetos de botão/divisor, ignore
              if (option.value === '__CLEAN_BUTTON__' || option.value === '__DIVIDER__') return false;
              
              // Compara o ID da opção com o valor selecionado
              return String(option.value) === String(value.value);
            }}

            // 4. Converte os IDs do formulário de volta para objetos das 'options' originais
            value={options.filter((opt) => 
              safeFieldValue.some((val: any) => String(val) === String(opt.value))
            )}

            getOptionLabel={(option) => option.text || ''}
            
            onChange={(_, newValue) => {
              // Filtra apenas as opções reais (remove botões extras se clicados)
              const selectedOptions = newValue.filter(
                (opt) => opt.value !== '__CLEAN_BUTTON__' && opt.value !== '__DIVIDER__'
              );

              const values = selectedOptions.map((option) => option.value);
              field.onChange(values);
              onChangeAutocomplete?.(values, selectedOptions);
            }}
            
            // ... restante das props (renderTags, renderOption, renderInput)
            renderTags={(tagValue, getTagProps) => {
              if (canShowTags)
                return (
                  <>
                    {tagValue.length > 0 && (
                      <ChipItem {...getTagProps({ index: 0 })} label={tagValue[0].text} />
                    )}
                    {tagValue.length > 1 && <MoreItemsChip label="..." size="medium" />}
                  </>
                );
              return null;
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
                <MenuItem key={key} {...optionProps}>
                  <Checkbox 
                    checked={safeFieldValue.some((val: any) => String(val) === String(option.value))} 
                  />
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
        );
      }}
    />
  );
}
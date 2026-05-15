import { FilterContent } from '@/components/FilterContent';
import { MenuItem } from '@/components/Menu/MenuItem';
import { STATUS_COLLECT } from '@/features/Collections/enums/status';
import { yupResolver } from '@hookform/resolvers/yup';
import SearchIcon from '@mui/icons-material/SearchOutlined';
import { FormControl, InputLabel, OutlinedInput, Select } from '@mui/material';
import { useMemo } from 'react';
import { Controller, useForm, useFormState } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import * as yup from 'yup';
import { Filter } from '../../../../constants/filter';
import { Button, Content, Footer, Form } from './styles';
import { useTranslation } from 'react-i18next';
import { FilterEnum } from '@/features/Collections/enums/filters';

const requestFiltersSchema = yup.object({
  filter: yup.string().required(),
  CronStatus: yup
    .mixed<keyof typeof STATUS_COLLECT | ''>()
    .oneOf([...Object.keys(STATUS_COLLECT).map(Number), ''])
    .when('filter', {
      is: 'Status',
      then: (schema) => schema.required('Campo obrigatório'),
      otherwise: (schema) => schema,
    }),
  Code: yup.string().when('filter', {
    is: 'Produto',
    then: (schema) => schema.required('Campo obrigatório'),
    otherwise: (schema) => schema,
  }),
  WorInsDocNumber: yup.string().when('filter', {
    is: 'Instrução de trabalho',
    then: (schema) => schema.required('Campo obrigatório'),
  }),
});

export type CollectionFiltersSchema = yup.InferType<typeof requestFiltersSchema>;

export function CollectionFilter() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  const filterCronStatus = searchParams.get('CronStatus');
  const filterCode = searchParams.get('Code');
  const filterWorInsDocNumber = searchParams.get('WorInsDocNumber');

  const getStatusCode = (statusName: string | null) => {
    if (filterCronStatus) return Number(filterCronStatus);
    const entry = Object.entries(STATUS_COLLECT).find(([, value]) => value === statusName);
    return entry ? Number(entry[0]) : '';
  };

  const { handleSubmit, control, watch } = useForm<CollectionFiltersSchema>({
    resolver: yupResolver(requestFiltersSchema),
    values: {
      filter: filterCronStatus
        ? 'CronStatus'
        : filterCode
          ? 'Code'
          : filterWorInsDocNumber
            ? 'WorInsDocNumber'
            : '',
      CronStatus: getStatusCode(filterCronStatus) ?? '',
      Code: filterCode ?? '',
      WorInsDocNumber: filterWorInsDocNumber ?? '',
    },
  });

  const optionsFilter = useMemo(() => {
    return Filter;
  }, []);

  function handleFilter({ CronStatus, Code, WorInsDocNumber }: CollectionFiltersSchema) {
    setSearchParams((state) => {
      if (CronStatus) state.set('CronStatus', String(CronStatus));
      else state.delete('CronStatus');

      if (Code) state.set('Code', Code);
      else state.delete('Code');

      if (WorInsDocNumber) state.set('WorInsDocNumber', WorInsDocNumber);
      else state.delete('WorInsDocNumber');

      state.set('page', '1');
      return state;
    });
  }

  function handleRemoveFilter(filter: 'CronStatus' | 'Code' | 'WorInsDocNumber') {
    setSearchParams((state) => {
      if (filter === 'CronStatus') state.delete('CronStatus');
      if (filter === 'Code') state.delete('Code');
      if (filter === 'WorInsDocNumber') state.delete('WorInsDocNumber');

      state.set('page', '1');
      return state;
    });
  }

  const selectedFilter = watch('filter');

  function StatusController() {
    return (
      <Controller
        name="CronStatus"
        control={control}
        render={({ field }) => (
          <FormControl sx={{ width: '100%' }} size="medium">
            <InputLabel id="status">{t(FilterEnum.SeacherStatus)}</InputLabel>
            <Select
              {...field}
              labelId="status-checkbox-label"
              id="status"
              input={<OutlinedInput label="Pesquisar por status" />}
              disabled={!selectedFilter}
              value={field.value === undefined ? '' : field.value}
            >
              {Object.entries(STATUS_COLLECT).map(([key, value]) => (
                <MenuItem key={key} value={Number(key)}>
                  {value}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      />
    );
  }

  function CodeController() {
    return (
      <Controller
        name="Code"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth>
            <InputLabel htmlFor="search-for">{t(FilterEnum.SearchProduct)}</InputLabel>
            <OutlinedInput
              {...field}
              id="search-for"
              disabled={!selectedFilter}
              label="Pesquisar por código do produto"
            />
          </FormControl>
        )}
      />
    );
  }

  function WorInsDocNumberController() {
    return (
      <Controller
        name="WorInsDocNumber"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth>
            <InputLabel htmlFor="search-for">{t(FilterEnum.SearchInstruction)}</InputLabel>
            <OutlinedInput
              {...field}
              id="search-for"
              disabled={!selectedFilter}
              label="Pesquisar por instrução de trabalho"
            />
          </FormControl>
        )}
      />
    );
  }

  function DefaultController() {
    return (
      <FormControl fullWidth>
        <InputLabel>{t(FilterEnum.Search)}</InputLabel>
        <OutlinedInput id="search-for" disabled label="Pesquisar por" />
      </FormControl>
    );
  }

  const FilterToShow = {
    '': <DefaultController />,
    CronStatus: <StatusController />,
    Code: <CodeController />,
    WorInsDocNumber: <WorInsDocNumberController />,
  } as const;

  function SubmitButton() {
    const { isValid } = useFormState({ control });
    return (
      <Button buttonType="circle" variant="contained" type="submit" disabled={!isValid}>
        <SearchIcon />
      </Button>
    );
  }

  return (
    <Content>
      <Form onSubmit={handleSubmit(handleFilter)}>
        <Controller
          name="filter"
          control={control}
          render={({ field: { name, onChange, value } }) => (
            <FormControl sx={{ width: '100%' }} size="medium">
              <InputLabel id="filters">{t(FilterEnum.Filter)}</InputLabel>
              <Select
                labelId="filter-checkbox-label"
                id="filters"
                input={<OutlinedInput label="Tag" />}
                name={name}
                onChange={onChange}
                value={value}
              >
                {optionsFilter.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.text}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        />

        {FilterToShow[selectedFilter as keyof typeof FilterToShow]}

        <SubmitButton />
      </Form>

      <Footer $isVisible={!!(filterCronStatus || filterCode || filterWorInsDocNumber)}>
        {filterCronStatus && (
          <FilterContent
            field="Status"
            value={STATUS_COLLECT[Number(filterCronStatus)]}
            onClose={() => handleRemoveFilter('CronStatus')}
          />
        )}

        {filterCode && (
          <FilterContent
            field="Produto"
            value={filterCode}
            onClose={() => handleRemoveFilter('Code')}
          />
        )}

        {filterWorInsDocNumber && (
          <FilterContent
            field="Instrução de Trabalho"
            value={filterWorInsDocNumber}
            onClose={() => handleRemoveFilter('WorInsDocNumber')}
          />
        )}
      </Footer>
    </Content>
  );
}

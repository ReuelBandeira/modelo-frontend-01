import { FilterContent } from '@/components/FilterContent';
import { MenuItem } from '@/components/Menu/MenuItem';
import { useStatus } from '@/hooks/useStatus';
import { yupResolver } from '@hookform/resolvers/yup';
import SearchIcon from '@mui/icons-material/SearchOutlined';
import { FormControl, InputLabel, OutlinedInput, Select } from '@mui/material';
import { useMemo } from 'react';
import { Controller, useForm, useFormState } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import * as yup from 'yup';
import { Filter } from '../../../../constants/filter';
import { Button, Content, Footer, Form } from './styles';
import { FilterEnum } from '@/features/Collections/enums/filters';
import { useTranslation } from 'react-i18next';

export const getCronoanalysisFiltersSchema = (STATUS_CRONO: Record<number, string>) =>
  yup.object({
    filter: yup.string().required(),
    CronStatus: yup
      .mixed<keyof typeof STATUS_CRONO | ''>()
      .oneOf([...Object.keys(STATUS_CRONO).map(Number), ''])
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
    CronId: yup.string().when('filter', {
      is: 'CronId',
      then: (schema) => schema.required('Campo obrigatório'),
      otherwise: (schema) => schema,
    }),
  });

export type CronanalysisFiltersSchema = yup.InferType<ReturnType<typeof getCronoanalysisFiltersSchema>>;

export function CronoanalysisFilter() {
  const { STATUS_CRONO } = useStatus();
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  const filterCronStatus = searchParams.get('CronStatus');
  const filterCode = searchParams.get('Code');
  const filterWorInsDocNumber = searchParams.get('WorInsDocNumber');
  const filterCronId = searchParams.get('CronId');

  const getStatusCode = (statusName: string | null) => {
    if (filterCronStatus) return Number(filterCronStatus);
    const entry = Object.entries(STATUS_CRONO).find(([, value]) => value === statusName);
    return entry ? Number(entry[0]) : '';
  };


  const schema = useMemo(() => getCronoanalysisFiltersSchema(STATUS_CRONO), [STATUS_CRONO]);

  const { handleSubmit, control, watch } = useForm<CronanalysisFiltersSchema>({
    resolver: yupResolver(schema),
    values: {
      filter: filterCronStatus
        ? 'CronStatus'
        : filterCode
          ? 'Code'
          : filterWorInsDocNumber
            ? 'WorInsDocNumber'
            : filterCronId
              ? 'CronId'
              : '',
      CronStatus: getStatusCode(filterCronStatus) ?? '',
      Code: filterCode ?? '',
      WorInsDocNumber: filterWorInsDocNumber ?? '',
      CronId: filterCronId ?? '',
    },
  });

  const optionsFilter = useMemo(() => {
    return Filter;
  }, []);

  function handleFilter({ CronStatus, Code, WorInsDocNumber, CronId }: CronanalysisFiltersSchema) {
    setSearchParams((state) => {
      if (CronStatus) state.set('CronStatus', String(CronStatus));
      else state.delete('CronStatus');

      if (Code) state.set('Code', Code);
      else state.delete('Code');

      if (WorInsDocNumber) state.set('WorInsDocNumber', WorInsDocNumber);
      else state.delete('WorInsDocNumber');

      if (CronId) state.set('CronId', CronId);
      else state.delete('CronId');

      state.set('page', '1');
      return state;
    });
  }

  function handleRemoveFilter(filter: 'CronStatus' | 'Code' | 'WorInsDocNumber' | 'CronId') {
    setSearchParams((state) => {
      if (filter === 'CronStatus') state.delete('CronStatus');
      if (filter === 'Code') state.delete('Code');
      if (filter === 'WorInsDocNumber') state.delete('WorInsDocNumber');
      if (filter === 'CronId') state.delete('CronId');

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
              labelId="status"
              id="status"
              input={<OutlinedInput label={t(FilterEnum.SeacherStatus)} />}
              disabled={!selectedFilter}
              value={field.value === undefined ? '' : field.value}
            >
              {Object.entries(STATUS_CRONO).map(([key, value]) => (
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
              label={t(FilterEnum.SearchProduct)}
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
              label={t(FilterEnum.SearchInstruction)}
            />
          </FormControl>
        )}
      />
    );
  }

  function CronIdController() {
    return (
      <Controller
        name="CronId"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth>
            <InputLabel htmlFor="search-for">{t(FilterEnum.SearchCronId)}</InputLabel>
            <OutlinedInput
              {...field}
              id="search-for"
              disabled={!selectedFilter}
              label={t(FilterEnum.SearchCronId)}
              inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '');
                field.onChange(value);
              }}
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
        <OutlinedInput id="search-for" disabled label={t(FilterEnum.Search)} />
      </FormControl>
    );
  }

  const FilterToShow = {
    '': <DefaultController />,
    CronStatus: <StatusController />,
    Code: <CodeController />,
    WorInsDocNumber: <WorInsDocNumberController />,
    CronId: <CronIdController />,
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
              <InputLabel id="filters-type">{t(FilterEnum.Filter)}</InputLabel>
              <Select
                labelId="filters-type"
                label={t(FilterEnum.Filter)}
                id="filters"
                input={<OutlinedInput label="Tag" />}
                name={name}
                onChange={onChange}
                value={value}
              >
                {optionsFilter.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {t(opt.text)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        />

        {FilterToShow[selectedFilter as keyof typeof FilterToShow]}

        <SubmitButton />
      </Form>

      <Footer $isVisible={!!(filterCronStatus || filterCode || filterWorInsDocNumber || filterCronId)}>
        {filterCronStatus && (
          <FilterContent
            field={t('common.filters.labels.searchStatus')}
            value={STATUS_CRONO[Number(filterCronStatus)]}
            onClose={() => handleRemoveFilter('CronStatus')}
          />
        )}

        {filterCode && (
          <FilterContent
            field={t('common.filters.labels.searchProduct')}
            value={filterCode}
            onClose={() => handleRemoveFilter('Code')}
          />
        )}

        {filterWorInsDocNumber && (
          <FilterContent
            field={t('common.filters.labels.searchInstruction')}
            value={filterWorInsDocNumber}
            onClose={() => handleRemoveFilter('WorInsDocNumber')}
          />
        )}

        {filterCronId && (
          <FilterContent
            field={t('common.filters.labels.searchCronId')}
            value={filterCronId}
            onClose={() => handleRemoveFilter('CronId')}
          />
        )}
      </Footer>
    </Content>
  );
}

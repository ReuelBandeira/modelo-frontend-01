import { FilterContent } from '@/components/FilterContent';
import { MenuItem } from '@/components/Menu/MenuItem';
import { yupResolver } from '@hookform/resolvers/yup';
import SearchIcon from '@mui/icons-material/SearchOutlined';
import { FormControl, InputLabel, OutlinedInput, Select } from '@mui/material';
import { useMemo } from 'react';
import { Controller, useForm, useFormState } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import * as yup from 'yup';
import { ButtonCircle, Content, Footer, Form } from './styles';
import { useTranslation } from 'react-i18next';

export const getAvNavFiltersSchema = (STATUS: Record<number, string>) =>
  yup.object({
    filter: yup.string().required(),
    Status: yup
      .mixed<keyof typeof STATUS | ''>()
      .oneOf([...Object.keys(STATUS).map(Number), ''])
      .when('filter', {
        is: 'Status',
        then: (schema) => schema.required('Campo obrigatório'),
      }),

    CronId: yup.string().when('filter', {
      is: 'CronId',
      then: (schema) => schema.required('Campo obrigatório'),
    }),

    AvNavId: yup.string().when('filter', {
      is: 'AvNavId',
      then: (schema) => schema.required('Campo obrigatório'),
    }),

    WorkInsDocNumber: yup.string().when('filter', {
      is: 'WorkInsDocNumber',
      then: (schema) => schema.required('Campo obrigatório'),
    }),
  });

export type AvNavFiltersSchema = yup.InferType<ReturnType<typeof getAvNavFiltersSchema>>;

export function CollectionFilterMock() {
  const { t } = useTranslation();

  const [searchParams, setSearchParams] = useSearchParams();

  const filterStatus = searchParams.get('Status');
  const filterCronId = searchParams.get('CronId');
  const filterAvNavId = searchParams.get('AvNavId');
  const filterInstruction = searchParams.get('WorkInsDocNumber');

  const STATUS_AVNAV: any = {
    1: t('avnav.status.draft'),
    // 2: t('avnav.status.inProgress'),
    3: t('avnav.status.completed'),
    4: t('avnav.status.cancelled'),
    5: t('avnav.status.obsolete'),
  };

  const getStatusCode = (status: string | null) => {
    if (filterStatus) return Number(filterStatus);
    const entry = Object.entries(STATUS_AVNAV).find(([, value]) => value === status);
    return entry ? Number(entry[0]) : '';
  };

  const FILTER_OPTIONS = [
    { value: 'CronId', text: t('avnav.filter.chronoanalysisID') },
    { value: 'AvNavId', text: t('avnav.filter.avnavID') },
    { value: 'WorkInsDocNumber', text: t('avnav.filter.workInstruction') },
    { value: 'Status', text: 'Status' },
  ];

  const schema = useMemo(() => getAvNavFiltersSchema(STATUS_AVNAV), []);

  const { handleSubmit, control, watch } = useForm<AvNavFiltersSchema>({
    resolver: yupResolver(schema),
    values: {
      filter: filterStatus
        ? 'Status'
        : filterCronId
          ? 'CronId'
          : filterAvNavId
            ? 'AvNavId'
            : filterInstruction
              ? 'WorkInsDocNumber'
              : '',
      Status: getStatusCode(filterStatus),
      CronId: filterCronId ?? '',
      AvNavId: filterAvNavId ?? '',
      WorkInsDocNumber: filterInstruction ?? '',
    },
  });

  const selectedFilter = watch('filter');

  function handleFilter({ Status, CronId, AvNavId, WorkInsDocNumber }: AvNavFiltersSchema) {
    setSearchParams((state) => {
      Status ? state.set('Status', String(Status)) : state.delete('Status');
      CronId ? state.set('CronId', String(CronId)) : state.delete('CronId');
      AvNavId ? state.set('AvNavId', String(AvNavId)) : state.delete('AvNavId');
      WorkInsDocNumber
        ? state.set('WorkInsDocNumber', String(WorkInsDocNumber))
        : state.delete('WorkInsDocNumber');

      state.set('page', '1');
      return state;
    });
  }

  function removeFilter(key: 'Status' | 'CronId' | 'AvNavId' | 'WorkInsDocNumber') {
    setSearchParams((state) => {
      state.delete(key);
      state.set('page', '1');
      return state;
    });
  }

  const Controllers = {
    '': (
      <FormControl fullWidth>
        <InputLabel>{t('avnav.filter.search')}</InputLabel>
        <OutlinedInput disabled label="Pesquisar" />
      </FormControl>
    ),

    CronId: (
      <Controller
        name="CronId"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth>
            <InputLabel>{t('avnav.filter.chronoanalysisID')}</InputLabel>
            <OutlinedInput
              {...field}
              label={t('avnav.filter.chronoanalysisID')}
              inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '');
                field.onChange(value);
              }}
            />
          </FormControl>
        )}
      />
    ),

    AvNavId: (
      <Controller
        name="AvNavId"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth>
            <InputLabel>{t('avnav.filter.avnavID')}</InputLabel>
            <OutlinedInput {...field} label="Id da AV/NAV" />
          </FormControl>
        )}
      />
    ),

    WorkInsDocNumber: (
      <Controller
        name="WorkInsDocNumber"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth>
            <InputLabel>{t('avnav.filter.workInstruction')}</InputLabel>
            <OutlinedInput {...field} label="Instrução de Trabalho" />
          </FormControl>
        )}
      />
    ),

    Status: (
      <Controller
        name="Status"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select {...field} label="Status">
              {Object.entries(STATUS_AVNAV).map(([key, value]) => (
                <MenuItem key={key} value={Number(key)}>
                  {value as string}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      />
    ),
  };

  const { isValid } = useFormState({ control });

  return (
    <Content>
      <Form onSubmit={handleSubmit(handleFilter)}>
        <Controller
          name="filter"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth>
              <InputLabel>{t('avnav.filter.filter')}</InputLabel>
              <Select {...field} label="Filtrar por">
                {FILTER_OPTIONS.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.text}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        />

        {Controllers[selectedFilter as keyof typeof Controllers]}

        <ButtonCircle variant="contained" disabled={!isValid} type="submit">
          <SearchIcon />
        </ButtonCircle>
      </Form>

      <Footer $isVisible={!!(filterStatus || filterAvNavId || filterCronId || filterInstruction)}>
        {filterStatus && (
          <FilterContent
            field="Status"
            value={STATUS_AVNAV[filterStatus]}
            onClose={() => removeFilter('Status')}
          />
        )}

        {filterCronId && (
          <FilterContent
            field={t('avnav.filter.chronoanalysisID')}
            value={filterCronId}
            onClose={() => removeFilter('CronId')}
          />
        )}

        {filterAvNavId && (
          <FilterContent
            field={t('avnav.filter.avnavID')}
            value={filterAvNavId}
            onClose={() => removeFilter('AvNavId')}
          />
        )}

        {filterInstruction && (
          <FilterContent
            field={t('avnav.filter.workInstruction')}
            value={filterInstruction}
            onClose={() => removeFilter('WorkInsDocNumber')}
          />
        )}
      </Footer>
    </Content>
  );
}

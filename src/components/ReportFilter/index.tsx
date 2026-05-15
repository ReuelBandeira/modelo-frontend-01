import { GetReportsByBuContent } from '@/@types/reports/chronoanalysis-by-bu';
import { GetReportsByLobContent } from '@/@types/reports/chronoanalysis-by-lob';
import { GetReportsByLobBuContent } from '@/@types/reports/chronoanalysis-by-lob-and-bu';
import { GetReportsByOwnerContent } from '@/@types/reports/chronoanalysis-by-owner';
import { FilterSchema } from '@/features/validations/ReportFilter';
import { GetReportsByBu } from '@/services/get-reports-by-bu';
import { GetReportsByLob } from '@/services/get-reports-by-lob';
import { GetReportsByLobBu } from '@/services/get-reports-by-lob-and-bu';
import { GetReportsByOwner } from '@/services/get-reports-by-owner';
import { Box, FormControl, Grid2, InputLabel, MenuItem, Select, useTheme } from '@mui/material';
import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { DateRangePicker } from '../UI/RangeFilter';
import { Button } from './styles';

import { SquareLOB } from '@/assets/icons/squareLOB';
import { ModalFormEnum } from '@/features/Requests/enums';
import arrowDownLOB from '@assets/icons/arrowDownLOB.svg';
import arrowUpLOB from '@assets/icons/arrowUpLOB.svg';
import SearchIcon from '@mui/icons-material/SearchOutlined';
// import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { useLocation, useNavigate } from 'react-router-dom';
import { GetCentersInCrono, GetCentersParam } from '@/services/Cronoanalysis/get-centers';
import { FilialResponse } from '@/features/Filials/types/filials';
import { handleGetOptions } from '@/utils/handleGetOptionsPaginated';
import { SelectAutocomplete } from '../UI/Autocomplete';
import { GetBusInCrono, GetBusParam } from '@/services/Cronoanalysis/get-bus';
import { BuResponse } from '@/interfaces/Cronoanalysis/IBus';
import {
  GetResponsiblesInCrono,
  GetResponsiblesParam,
} from '@/services/Cronoanalysis/get-responsibles';
import { ResponsibleResponse } from '@/features/Responsibles/types/responsibles';

type FilterType = 'crono-bu' | 'crono-responsible' | 'lob-condition' | 'condition-lob-bu' | '';

type OptionWithIcon = {
  value: string | number;
  label: string;
  icon?: string | JSX.Element;
};

interface FormValues {
  type: FilterType;
  buCrono?: number;
  buCondition?: number;
  responsible?: number | undefined;
  status?: string | undefined;
  lob?: string | undefined;
  center: number;
  startDate: string;
  endDate: string;
}

const getSecondFieldName = (type: FilterType) => {
  switch (type) {
    case 'crono-bu':
      return 'buCrono';
    case 'crono-responsible':
      return 'status';
    case 'lob-condition':
      return 'lob';
    case 'condition-lob-bu':
      return 'buCondition';
    default:
      return '';
  }
};

const getSecondLabel = (type: FilterType): string => {
  const map: Record<FilterType, string> = {
    'crono-bu': 'BU',
    'crono-responsible': 'Status',
    'lob-condition': 'LOB',
    'condition-lob-bu': 'BU',
    '': '',
  };
  return map[type];
};

interface ReportFilterParams {
  onSearch: (
    data:
      | GetReportsByBuContent
      | GetReportsByOwnerContent
      | GetReportsByLobContent
      | GetReportsByLobBuContent,
    filterSchema: FilterSchema
  ) => void;
}

export const ReportFilter = ({ onSearch }: ReportFilterParams) => {
  const queryClient = useQueryClient();
  const [searchCenters, setSearchCenters] = useState('');
  const [searchBu, setSearchBus] = useState('');
  const [searchResposibles, setSearchResposibles] = useState('');

  const methods = useFormContext<FilterSchema>();
  const {
    control,
    handleSubmit,
    formState: { isValid },
    setValue,
    getValues,
    resetField,
    clearErrors,
    trigger
  } = methods;

  const type = useWatch({ control, name: 'type' });
  const secondFieldName = getSecondFieldName(type);
  const secondLabel = getSecondLabel(type);
  const theme = useTheme();
  const { t } = useTranslation();
  const navigate = useNavigate();
  // const navigate = useSafeNavigate();
  const location = useLocation();

  const {
    data: bus,
    isLoading: isLoadingBus,
    isFetchingNextPage: isFetchingNextPageBus,
    fetchNextPage: fetchNextPageBus,
    hasNextPage: hasNextPageBus,
  } = useInfiniteQuery({
    queryKey: ['Bus-List', searchBu, type],
    queryFn: ({ pageParam = 0 }) =>
      handleGetOptions<GetBusParam, BuResponse>({
        pageParam,
        fetchOptions: GetBusInCrono,
        params: {
          page: pageParam,
          limit: 10,
          name: searchBu,
          status: type === 'condition-lob-bu',
        },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => lastPage.nextPage,
  });

  const {
    data: centers,
    isLoading: isLoadingCenters,
    isFetchingNextPage: isFetchingNextPageCenters,
    fetchNextPage: fetchNextPageCenters,
    hasNextPage: hasNextPageCenters,
  } = useInfiniteQuery({
    queryKey: ['Centers-List', searchCenters, type],
    queryFn: ({ pageParam = 0 }) =>
      handleGetOptions<GetCentersParam, FilialResponse>({
        pageParam,
        fetchOptions: GetCentersInCrono,
        params: {
          page: pageParam,
          limit: 10,
          name: searchCenters,
          status: type === 'lob-condition' || type === 'condition-lob-bu',
        },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => lastPage.nextPage,
  });

  const {
    data: responsibles,
    isLoading: isLoadingResponsibles,
    isFetchingNextPage: isFetchingNextPageResponsibles,
    fetchNextPage: fetchNextPageResponsibles,
    hasNextPage: hasNextPageResponsibles,
  } = useInfiniteQuery({
    queryKey: ['Responsibles-List', searchResposibles, type],
    queryFn: ({ pageParam = 0 }) =>
      handleGetOptions<GetResponsiblesParam, ResponsibleResponse>({
        pageParam,
        fetchOptions: GetResponsiblesInCrono,
        params: { page: pageParam, limit: 10, name: searchResposibles },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => lastPage.nextPage,
  });

  const typeOptions = [
    { value: 'crono-bu', label: t('reports.filter.options.cronoBu') },
    { value: 'crono-responsible', label: t('reports.filter.options.cronoResponsible') },
    { value: 'lob-condition', label: t('reports.filter.options.lobCondition') },
    { value: 'condition-lob-bu', label: t('reports.filter.options.conditionLobBu') },
  ];

  const statusOptions = [
    { value: 0, label: t('reports.filter.all') },
    { value: 1, label: t('reports.filter.status.approved') },
    { value: 2, label: t('reports.filter.status.pending') },
  ];

  const lobOptions = [
    { value: 0, label: `${t('common.subtitles.labels.all')}` },
    {
      value: 1,
      label: `${t('common.subtitles.labels.up')} 85%`,
      icon: <img src={arrowUpLOB} alt="up" />,
    },
    {
      value: 2,
      label: `${t('common.subtitles.labels.down')} 85%`,
      icon: (
        <div
          style={{
            marginRight: '8px',
            marginLeft: '4px',
          }}
        >
          <SquareLOB $type="yellow" />
        </div>
      ),
    },
    {
      value: 3,
      label: `${t('common.subtitles.labels.down')} 75%`,
      icon: <img src={arrowDownLOB} alt="down" />,
    },
  ];

  const getSecondFieldOptions = (type: FilterType): OptionWithIcon[] => {
    switch (type) {
      case 'crono-responsible':
        return statusOptions;

      case 'lob-condition':
        return lobOptions;

      default:
        return [];
    }
  };

  const secondFieldOptions = getSecondFieldOptions(type);

  const onSubmit = async (data: FormValues) => {
    try {
      let result:
        | GetReportsByBuContent
        | GetReportsByOwnerContent
        | GetReportsByLobContent
        | GetReportsByLobBuContent = {} as
        | GetReportsByBuContent
        | GetReportsByOwnerContent
        | GetReportsByLobContent
        | GetReportsByLobBuContent;
      switch (type) {
        case 'crono-bu': {
          const response = await GetReportsByBu({
            BusId: Number(data.buCrono),
            CenId: Number(data.center),
            DateEnd: data.endDate,
            DateStart: data.startDate,
            page: 1,
            limit: 10,
            temp: 'BU do filtro',
          });
          result = response;
          break;
        }
        case 'crono-responsible': {
          const response = await GetReportsByOwner({
            CronOwnerId: Number(data.responsible),
            CronStatus: Number(data.status),
            CenId: Number(data.center),
            DateEnd: data.endDate,
            DateStart: data.startDate,
            page: 1,
            limit: 10,
            temp: 'Owner do filtro',
          });
          result = response;
          break;
        }
        case 'lob-condition': {
          const response = await GetReportsByLob({
            DataLob: Number(data.lob),
            CenId: Number(data.center),
            DateEnd: data.endDate,
            DateStart: data.startDate,
            page: 1,
            limit: 10,
          });
          result = response;
          break;
        }
        case 'condition-lob-bu': {
          const response = await GetReportsByLobBu({
            BusId: Number(data.buCondition),
            CenId: Number(data.center),
            DateEnd: data.endDate,
            DateStart: data.startDate,
            page: 1,
            limit: 10,
          });
          result = response;
          break;
        }
      }
      queryClient.invalidateQueries({ queryKey: ['Cronoanalysis-List'] });
      queryClient.invalidateQueries({ queryKey: ['crono-bu'] });
      queryClient.invalidateQueries({ queryKey: ['crono-responsible'] });
      queryClient.invalidateQueries({ queryKey: ['lob-condition'] });
      queryClient.invalidateQueries({ queryKey: ['condition-lob-bu'] });

      const newSearchParams = new URLSearchParams(window.location.search);
      newSearchParams.set('page', '1');
      newSearchParams.delete('limit');
      navigate({ search: newSearchParams.toString() }, { replace: true });

      onSearch(result, data);
    } catch (error) {
      console.error('Erro ao buscar relatórios:', error);
    }
  };

  type FilterType = '' | 'crono-bu' | 'crono-responsible' | 'lob-condition' | 'condition-lob-bu';
  const [historyType, setHistoryType] = useState<FilterType[]>(() => {
    return type ? [type] : [];
  });
  useEffect(() => {
    if (!type) return;

    setHistoryType((prevHistory) => {
      const lastValue = prevHistory[prevHistory.length - 1];
      if (lastValue === type) {
        return prevHistory;
      }
      return [...prevHistory, type];
    });
  }, [type]);

  useEffect(() => {
    if (historyType.length > 1) {
      const secondName = getSecondFieldName(type);
      if (secondName) {
        resetField(secondName);
        clearErrors(secondName);
        setValue(secondName, '');
        setValue('buCrono', undefined);
        setValue('buCondition', undefined);
        resetField('buCrono', );
        resetField('buCondition');

        setSearchBus('');
        setValue('status', '');
        setValue('responsible', undefined);
        setValue('lob', '');
        setValue('center', 0);
      }
      onSearch(
        { data: [], count: 10, limit: 0, page: 1, pages: 1 },
        { center: 0, endDate: '', startDate: '', type: '' }
      );
    }
  }, [type, historyType]);

  useEffect(() => {
    if (location.state) {
      const filterOptions = location.state.filterOptions;
      setValue('type', filterOptions.type);
      setValue('center', 0);
      setValue('startDate', filterOptions.startDate);
      setValue('endDate', filterOptions.endDate);
      switch (filterOptions.type) {
        case 'crono-bu':
          setValue('buCrono', filterOptions.buCrono);
          break;
        case 'crono-responsible':
          setValue('responsible', 0);
          setValue('status', filterOptions.status);
          break;
        case 'lob-condition':
          setValue('lob', filterOptions.lob);
          break;
        case 'condition-lob-bu':
          console.log(filterOptions);          
          setValue('buCondition', filterOptions.bu);
          break;
        default:
          break;
      }
    }
  }, []);

  return (
    <>
      <Grid2 spacing={{ lg: 1, xl: 2 }} container direction="row">
        <Grid2 size={3}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <FormControl
                fullWidth
                sx={{
                  flex: 1,
                  [theme.breakpoints.down('xl')]: {
                    flex: 0,
                  },
                }}
              >
                <InputLabel id="type-label">{t('reports.filter.type')}</InputLabel>
                <Select {...field} labelId="type-label" label={t('reports.filter.type')}>
                  {typeOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />
        </Grid2>

        {type === 'crono-responsible' && (
          <Grid2 size={2}>
            <SelectAutocomplete<FilterSchema>
              id="responsible-autocomplete"
              control={control}
              controlName="responsible"
              label={t(ModalFormEnum.LabelResponsible)}
              onInputChange={(value) => setSearchResposibles(value)}
              value={searchResposibles}
              noOptionsText={!isLoadingResponsibles ? t('common.feedbacks.noOptions') : 'Buscando'}
              freeSolo={isLoadingResponsibles}
              hasCleanButton={true}
              formatData={{ replace: { pattern: /^\s+/ } }}
              pagination={{
                onLoadMore: fetchNextPageResponsibles,
                hasMoreData: hasNextPageResponsibles,
                isLoading: isLoadingResponsibles || isFetchingNextPageResponsibles,
              }}
              options={[
                { value: 0, text: t('reports.filter.all') },
                ...(responsibles?.pages?.flatMap((page: any) =>
                  page.data.map((item: ResponsibleResponse) => ({
                    value: item.keyUseId,
                    text: `${item.keyUseName}`,
                  }))
                ) || []),
              ]}
            />
          </Grid2>
        )}

        {type && (
          <>
            <Grid2 size={type === 'crono-responsible' ? 1.5 : 3.5}>
              {type === 'crono-bu' ? (
                <SelectAutocomplete<FilterSchema>
                  key={`buCrono-${type}`}
                  id="bu-autocomplete"
                  control={control}
                  controlName="buCrono"
                  label="BU"
                  onInputChange={(value) => setSearchBus(value)}
                  value={searchBu}
                  defaultValue={''}
                  noOptionsText={!isLoadingBus ? t('common.feedbacks.noOptions') : 'Buscando'}
                  freeSolo={isLoadingBus}
                  hasCleanButton={true}
                  formatData={{ replace: { pattern: /^\s+/ } }}
                  pagination={{
                    onLoadMore: fetchNextPageBus,
                    hasMoreData: hasNextPageBus,
                    isLoading: isLoadingBus || isFetchingNextPageBus,
                  }}
                  options={[
                    { value: 0, text: t('reports.filter.all') },
                    ...(bus?.pages.flatMap((page) =>
                      page.data.map((item: BuResponse) => ({
                        value: item.busId,
                        text: item.busAcronym + ' - ' + item.busName,
                      }))
                    ) || []),
                  ]}
                />
              ) : type === 'condition-lob-bu' ? (
                <SelectAutocomplete<FilterSchema>
                  key={`buCrono-${type}`}
                  id="bu-autocomplete"
                  control={control}
                  controlName="buCondition"
                  label="BU"
                  onInputChange={(value) => setSearchBus(value)}
                  // value={searchBu}
                  // defaultValue={''}
                  noOptionsText={!isLoadingBus ? t('common.feedbacks.noOptions') : 'Buscando'}
                  freeSolo={isLoadingBus}
                  hasCleanButton={true}
                  formatData={{ replace: { pattern: /^\s+/ } }}
                  pagination={{
                    onLoadMore: fetchNextPageBus,
                    hasMoreData: hasNextPageBus,
                    isLoading: isLoadingBus || isFetchingNextPageBus,
                  }}
                  options={[
                    { value: 0, text: t('reports.filter.all') },
                    ...(bus?.pages.flatMap((page) =>
                      page.data.map((item: BuResponse) => ({
                        value: item.busId,
                        text: item.busAcronym + ' - ' + item.busName,
                      }))
                    ) || []),
                  ]}
                />
              ) : (
                <Controller
                  key={secondFieldName}
                  name={secondFieldName as keyof FormValues}
                  control={control}
                  render={({ field }) => (
                    <FormControl
                      fullWidth
                      sx={{
                        flex: 1,
                      }}
                    >
                      <InputLabel id="second-label">{secondLabel}</InputLabel>
                      <Select
                        {...field}
                        value={field.value ?? ''}
                        labelId="second-label"
                        label={secondLabel}
                      >
                        {secondFieldOptions.map((option) => (
                          <MenuItem
                            key={option.value}
                            defaultValue={option.value ?? option.value}
                            value={option.value}
                          >
                            {option.icon ? (
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                {option.icon} {option.label}
                              </Box>
                            ) : (
                              option.label
                            )}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}
                />
              )}
            </Grid2>

            <Grid2 size={1.5}>
              <SelectAutocomplete<FilterSchema>
                id="center-autocomplete"
                control={control}
                controlName="center"
                label={t('reports.filter.center')}
                onInputChange={(value) => setSearchCenters(value)}
                value={searchCenters}
                noOptionsText={!isLoadingCenters ? t('common.feedbacks.noOptions') : 'Buscando'}
                freeSolo={isLoadingCenters}
                hasCleanButton={true}
                formatData={{ replace: { pattern: /^\s+/ } }}
                pagination={{
                  onLoadMore: fetchNextPageCenters,
                  hasMoreData: hasNextPageCenters,
                  isLoading: isLoadingCenters || isFetchingNextPageCenters,
                }}
                options={[
                  { value: 0, text: t('reports.filter.all') },
                  ...(centers?.pages.flatMap((page) =>
                    page.data.map((item: FilialResponse) => ({
                      value: item.cenId,
                      text: item.cenName,
                    }))
                  ) || []),
                ]}
              />
            </Grid2>

            <Grid2 size={3.5}>
              <DateRangePicker<FilterSchema>
                control={control}
                getValues={getValues}
                trigger={trigger}
                startFieldName="startDate"
                endFieldName="endDate"
              />
            </Grid2>

            <Grid2 size={0.5}>
              <Button
                data-testid="search-button"
                buttonType="circle"
                variant="contained"
                type="submit"
                disabled={!isValid}
                onClick={handleSubmit(onSubmit)}
              >
                <SearchIcon />
              </Button>
            </Grid2>
          </>
        )}
      </Grid2>
    </>
  );
};

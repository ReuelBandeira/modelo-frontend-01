import { FilterDashboardSchema } from '@/features/validations/FilterDashboard';
import { Box, Grid2 } from '@mui/material';
import { useFormContext } from 'react-hook-form';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { DateRangePicker } from '../UI/RangeFilter';
import { Button } from './styles';

import SearchIcon from '@mui/icons-material/SearchOutlined';
import { IDashboard } from '@/interfaces/Dashboard/IDashboard';
import { GetDashboard } from '@/services/get-dashboard';
import { useEffect, useState } from 'react';
import { handleGetOptions } from '@/utils/handleGetOptionsPaginated';
import { GetCentersInCrono, GetCentersParam } from '@/services/Cronoanalysis/get-centers';
import { FilialResponse } from '@/features/Filials/types/filials';
import { SelectAutocomplete } from '../UI/Autocomplete';

interface FormValues {
  center: number;
  startDate: string;
  endDate: string;
}

interface FilterDashboardParams {
  onSearch: (data: IDashboard) => void;
}

export const FilterDashboard = ({ onSearch }: FilterDashboardParams) => {
  const { t } = useTranslation();
  const [searchCenters, setSearchCenters] = useState('');

  const {
    control,
    handleSubmit,
    getValues,
    formState: { isValid },
    trigger,
  } = useFormContext<FilterDashboardSchema>();

  const {
    data: centers,
    isLoading: isLoadingCenters,
    isFetchingNextPage: isFetchingNextPageCenters,
    fetchNextPage: fetchNextPageCenters,
    hasNextPage: hasNextPageCenters,
  } = useInfiniteQuery({
    queryKey: ['Centers-List', searchCenters],
    queryFn: ({ pageParam = 0 }) =>
      handleGetOptions<GetCentersParam, FilialResponse>({
        pageParam,
        fetchOptions: GetCentersInCrono,
        params: { page: pageParam, limit: 10, name: searchCenters },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => lastPage.nextPage,
  });

  const onSubmit = async (data: FormValues) => {
    try {
      let result: IDashboard = await GetDashboard({
        CenId: Number(data.center),
        DateEnd: data.endDate,
        DateStart: data.startDate,
      });

      onSearch(result);
    } catch (error) {
      console.error('Erro ao buscar dados do dashboard:', error);
    }
  };

  useEffect(() => {
    (async () => {
      const isFormValid = await trigger();
      if (isFormValid) {
        onSubmit({
          center: getValues('center'),
          startDate: getValues('startDate'),
          endDate: getValues('endDate'),
        });
      }
    })();
  }, []);

  return (
    <Box sx={{ display: 'flex', width: '100%', justifyContent: 'space-between', gap: '1.5rem' }}>
      <Grid2 sx={{ width: '100%' }} container spacing={1.5} direction="row">
        <Grid2 size={4}>
          <SelectAutocomplete<FilterDashboardSchema>
            id="center-autocomplete"
            control={control}
            controlName="center"
            label={t('reports.filter.center')}
            onInputChange={(value) => setSearchCenters(value)}
            // value={searchCenters}
            // defaultValue={0}
            noOptionsText={!isLoadingCenters ? t('common.feedbacks.noOptions') : 'Buscando'}
            freeSolo={isLoadingCenters}
            formatData={{ replace: { pattern: /^\s+/ } }}
            hasCleanButton={true}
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

        <Grid2 size={8}>
          <DateRangePicker<FilterDashboardSchema>
            control={control}
            getValues={getValues}
            trigger={trigger}
            startFieldName="startDate"
            endFieldName="endDate"
          />
        </Grid2>
      </Grid2>
      <Button
        data-testid="search-button"
        buttonType="circle"
        variant="contained"
        type="submit"
        disabled={!isValid}
        onClick={handleSubmit(onSubmit)}
        sx={{
          alignSelf: 'flex-end',
          height: '4rem',
          // margin: '0rem 0rem 1.5rem 0rem !important',
          marginTop: '.4rem !important',
          // marginBottom: '1.5rem !important'
        }}
      >
        <SearchIcon />
      </Button>
    </Box>
  );
};

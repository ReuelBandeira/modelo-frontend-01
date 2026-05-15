import { SelectAutocomplete } from '../selectPost/components/selectInput';
import { Card } from '@/components/UI/Card';
import { FieldsEnum, SelectPostEnum } from '@/features/AvNav/enums/steps';
import { AvNavSchema } from '@/features/validations/AvNav';
import { Typography, useTheme, Box } from '@mui/material';
// import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { SuggestionTag } from './components/suggestionTag';
import { ChartAnalysisAvNav } from './components/chart';
import { useQuery } from '@tanstack/react-query';
// import { handleGetOptions } from '@/utils/handleGetOptionsPaginated';
// import { IWorkstationAvnav } from '@/interfaces/AvNav/IWorkstations';
import { GetWorkstation } from '@/services/AvNav/get-workstations';
import { FeedbacksEnum } from '@/features/WorkInstructions/Form/enums/feedbacks';
import { StudyResponse } from '@/features/StudyValidation/components/Study/types/study';
import { alert } from '@/store/alert';
import { useEffect } from 'react';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';

type SelectPostStepProps = {
  cronId?: string;
  data: StudyResponse | undefined;
  onSelectAvnav: (id: number) => void;
  onNewAvNav: (isNewAvNav: boolean) => void;
};

export const SelectPostStep = ({ cronId, data, onSelectAvnav, onNewAvNav }: SelectPostStepProps) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigate = useSafeNavigate();

  const { control, setValue } = useFormContext<any>();

   const { data: workstations = [], isLoading: isLoadingWorkstations } = useQuery({
      queryKey: ['Workstation-List', Number(cronId)],
      queryFn: () => GetWorkstation({ cronId: Number(cronId) }),
      enabled: !!Number(cronId),
    });

    const workstationOptions = workstations.map((item: any) => ({
    value: item.id,
    text: item.name,
    workstationItem: item,
  }));

  const handleAlert = async (value: any) => {
    const result = workstations
    .find(item => item.id === value);

    if (result?.isAvnav?.status == 3) {
      alert.confirm(
        t('avnav.alerts.newAvNav.title'),
        t('avnav.alerts.newAvNav.subTitle'),
        () => {
          // setSearchWorkstations(value);
          // adicionar aqui flag para chamar post normalmente
          onNewAvNav(true);
        },
        () => {
          // setSearchWorkstations('');
          setValue('workstationId', '');
          onNewAvNav(false);
        },
        {
          confirmText: t('avnav.alerts.newAvNav.confirm'),
          cancelText: t('avnav.alerts.newAvNav.selectPost'),
          cancelMode: 'primary',
          onThirdOption: () => {
            // setSearchWorkstations('');
            setValue('workstationId', '');
            navigate(-1);
          },
          thirdOptionText: t('avnav.alerts.newAvNav.deny'),
        }
      );
    } else {
      // setSearchWorkstations(value);
    }
  };

  useEffect(() => {
  if (!cronId) return;

  const workIdFromRoute = Number(
    new URLSearchParams(window.location.search).get('workId')
  );

  if (workIdFromRoute) {
    setValue('workstationId', workIdFromRoute);
  }
}, [cronId, setValue]);


  return (
    <Box sx={{ marginTop: '1rem' }}>
      <Card title={t(SelectPostEnum.Title)}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <Typography color={theme.palette.card.font}>{t(SelectPostEnum.Subtitle)}</Typography>
          <SuggestionTag
            showTitle
            showSubtitle
            workstationDesription={workstations[0]?.bottleneck.name || ''}
          />
          <SelectAutocomplete<AvNavSchema>
            id="select-workstation"
            control={control}
            controlName="workstationId"
            label={t(FieldsEnum.WorkStationField)}
            // value={searchWorkstations}
            noOptionsText={!isLoadingWorkstations ? FeedbacksEnum.NoOptions : 'Buscando'}
            defaultValue={1}
            freeSolo={isLoadingWorkstations}
            onChangeAutocomplete={(value, option) => {
              handleAlert(value)
               if (option.avnavId !== null) {
                onSelectAvnav(option.avnavId)
               }
            
            }}
            // onInputChange={(value) => setSearchWorkstations(value)}
            options={workstationOptions}
          />
        </Box>
      </Card>
      <ChartAnalysisAvNav data={data} />
    </Box>
  );
};

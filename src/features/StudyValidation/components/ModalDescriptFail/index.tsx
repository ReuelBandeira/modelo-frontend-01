import { Modal } from '@/components/UI';
import { SelectAutocomplete } from '@/components/UI/Autocomplete';
import { DatePicker } from '@/components/UI/DatePicker';
import { ModalFormEnum } from '@/features/Requests/enums';
import { GetResponsibles } from '@/features/Responsibles/services/get-responsibles';
import { ResponsibleResponse } from '@/features/Responsibles/types/responsibles';
import { queryClient } from '@/lib/react-query';
import { GetResponsiblesParam } from '@/services/Cronoanalysis/get-responsibles';
import { handleGetOptions } from '@/utils/handleGetOptionsPaginated';
import { Box, Checkbox, FormControlLabel, FormHelperText, Grid2, TextField } from '@mui/material';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { ResponsibleTable } from './responsibleTable';
import { useTheme } from '@mui/material/styles';

type Props = {
  isOpen: boolean;
  isReprov?: boolean;
  greaterAmplitude?: boolean;
  minorLob?: boolean;
  cronUserId?: number;
  cronUserName?: string;
  handleClose: () => void;
  handleSend: () => void;
  title: string;
};

export function ModalDescriptFail({
  isOpen,
  handleClose,
  handleSend,
  title,
  isReprov,
  greaterAmplitude,
  minorLob,
  cronUserName,
}: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const { control, handleSubmit, getValues, reset, watch } = useFormContext();
  const [searchResposibles, setSearchResposibles] = useState('');

  const textColor = theme.palette.graphs.font;
  
  const {
    data: responsibles,
    isLoading: isLoadingResponsibles,
    isFetchingNextPage: isFetchingNextPageResponsibles,
    fetchNextPage: fetchNextPageResponsibles,
    hasNextPage: hasNextPageResponsibles,
  } = useInfiniteQuery({
    queryKey: ['Responsibles-List', searchResposibles],
    queryFn: ({ pageParam = 0 }) =>
      handleGetOptions<GetResponsiblesParam, ResponsibleResponse>({
        pageParam,
        fetchOptions: GetResponsibles,
        params: { page: pageParam, limit: 10, name: searchResposibles },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => lastPage.nextPage,
  });

  function handleConfirmSubmit() {
    handleSubmit(handleSend)();
  }

  function handleExit() {
    handleClose();
    reset();
    setSearchResposibles('');
    queryClient.invalidateQueries({ queryKey: ['Responsibles-List'] });
  }

  const awareAmplitude = !!watch('cronAwareAmplitude');
  const awareLob = !!watch('cronAwareLob');

  const isReprovBool = !!isReprov;
  const greaterAmplitudeBool = !!greaterAmplitude;
  const minorLobBool = !!minorLob;

  const disableSubmit =
    (!isReprovBool && greaterAmplitudeBool && !awareAmplitude) ||
    (!isReprovBool && minorLobBool && !awareLob);  

  return (
    <Modal
      maxWidth="55.75rem"
      title={title}
      isOpen={isOpen}
      onClose={handleExit}
      mode="default"
      hasFooter={{
        onSubmit: () => handleConfirmSubmit(),
        disableSubmit,
        cancel: t('common.buttons.cancel'),
        save: t('common.buttons.send'),
      }}
    >
      {isReprov && (
        <>
         <Grid2 marginTop={-2}>
            <ResponsibleTable cronUserName={cronUserName || ''} isLoading={isLoadingResponsibles} />
         </Grid2>
         <Grid2 marginTop={2}>
            <span style={{ color: textColor, fontSize: 16, fontWeight: 400}}>{t('study.modal.disapprove.changeCollector')}</span>
         </Grid2>
         <Grid2 container columnSpacing={3} spacing={3} marginTop={2}>
          <Grid2 size={6}>
            <SelectAutocomplete<any>
              id="responsible-autocomplete"
              control={control}
              controlName="cronUserId"
              label={t(ModalFormEnum.LabelResponsible)}
              onInputChange={(value) => setSearchResposibles(value)}
              value={searchResposibles}
              hasCleanButton={true}
              noOptionsText={!isLoadingResponsibles ? t('common.feedbacks.noOptions') : 'Buscando'}
              freeSolo={isLoadingResponsibles}
              formatData={{ replace: { pattern: /^\s+/ } }}
              pagination={{
                onLoadMore: fetchNextPageResponsibles,
                hasMoreData: hasNextPageResponsibles,
                isLoading: isLoadingResponsibles || isFetchingNextPageResponsibles,
              }}
              options={
                responsibles?.pages?.flatMap((page: any) =>
                  page.data.map((item: ResponsibleResponse) => ({
                    value: item.keyUseId,
                    text: `${item.keyUseName}`,
                  }))
                ) || []
              }
            />
          </Grid2>
          <Grid2 size={{ md: 6, sm: 12, xs: 12 }}>
            <DatePicker<any>
              controlId="deadline-date-datepicker"
              control={control}
              controlName="cronDeadLine"
              label={t('study.modal.disapprove.deadline')}
            />
          </Grid2>
        </Grid2>
        </>
      )}
      {/* Campo de justificativa */}
      <Controller
        name="description"
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            {...field}
            fullWidth
            id="description-input"
            value={field.value}
            error={!!fieldState.error}
            onChange={(event) => field.onChange(event.target.value)}
            label={t(ModalFormEnum.LabelJustification)}
            multiline
            rows={3}
            variant="outlined"
            inputProps={{ maxLength: 250 }}
            sx={{ marginTop: '1rem' }}
            helperText={
              <FormHelperText>
                <Grid2 container spacing={4} sx={{ flexGrow: 1 }}>
                  <Grid2 size={6} sx={{ textAlign: 'left' }}>
                    {!!fieldState.error && t(fieldState.error?.message as string)}
                  </Grid2>
                  <Grid2 size={6} sx={{ textAlign: 'right' }}>
                    {`${getValues('description')?.length || 0}/${250}`}
                  </Grid2>
                </Grid2>
              </FormHelperText>
            }
          />
        )}
      />
      {!isReprov && (
        <Box sx={{ display: 'flex', flexDirection: 'column', mt: 2 }}>
          {greaterAmplitude && (
            <Controller
              name="cronAwareAmplitude"
              control={control}
              defaultValue={false}
              render={({ field }) => (
                <FormControlLabel
                  control={<Checkbox {...field} checked={field.value} />}
                  label={t('study.modal.amplitudeAbove')}
                />
              )}
            />
          )}

          {minorLob && (
            <Controller
              name="cronAwareLob"
              control={control}
              defaultValue={false}
              render={({ field }) => (
                <FormControlLabel
                  control={<Checkbox {...field} checked={field.value} />}
                  label={t('study.modal.lobBelow')}
                />
              )}
            />
          )}
        </Box>
      )}
    </Modal>
  );
}

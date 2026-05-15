import { AlertCollectIcon } from '@/assets/icons/alertCollect';
import { Resume } from '@/components/Resume';
import { Subtitles } from '@/components/Subtitles';
import { Accordion } from '@/components/UI/Accordion';
import { CardsWrapper, ContentWrapper, TitleWorkName } from '@/components/UI/Accordion/styles';
import { Card } from '@/components/UI/Card';
import { Table, TableProps } from '@/components/UI/Table';
import { CronoTooltip } from '@/components/UI/Tooltip';
import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';
import { cardWorkstationEnum } from '@/features/DataCollection/enums/cards';
// import { WorkInstruction } from '@/features/Requests/types/workinstructions';
import { useTable } from '@/features/StudyValidation/components/DataCollect/hooks/useTable';
import { IDataCollect } from '@/interfaces/Cronoanalysis/IDataCollect';
import { AbstractSamplesValues } from '@/utils/AbstractSamplesValues';
import { CalcDisposalMedia } from '@/utils/CalcDisposalMedia';
import { Theme } from '@emotion/react';
import { Box, FormHelperText, Grid2, IconButton, Stack, SxProps, TextField, useTheme } from '@mui/material';
import BigNumber from 'bignumber.js';
import { InfoIcon } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
  cronoColl: GetCronoanalysisContent;
  isLoading: boolean;
};

export function ViewWorkstations({ cronoColl, isLoading }: Props) {
  const { t } = useTranslation();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [changeHeight, setChangeHeight] = useState(false);
  const theme = useTheme();
  const { handleSamplesBody, handleOthersHeader } = useTable();
  if (isLoading) {
    return (
      <div style={{ justifyContent: 'center', alignItems: 'center', display: 'flex' }}>
        Loading...
      </div>
    );
  }

  const sxDefault: SxProps<Theme> = {
    borderWidth: 0,
    // backgroundColor: theme.palette.initial?.bgScreem,
    fontSize: '.875rem !important',
    color: theme.palette.table?.fontActive,
    height: '2.625rem',
  };

  const propsCards = (workIndex: number) => [
    {
      title: t('collect.cards.workstation.timeSummary.maximum'),
      color: theme.palette.primary[500],
      value: cronoColl.workInstructions[workIndex].workMaximum,
    },
    {
      title: t('collect.cards.workstation.timeSummary.minimum'),
      color: theme.palette.primary[500],
      value: cronoColl.workInstructions[workIndex].workMinimum,
    },
    {
      title: t('collect.cards.workstation.timeSummary.amplitude'),
      color:
        cronoColl.workInstructions[workIndex].workAmplitude > 3
          ? theme.palette.warning[500]
          : theme.palette.purple.main,
      value: cronoColl.workInstructions[workIndex].workAmplitude,
    },
    {
      title: t('collect.cards.workstation.timeSummary.standardDeviation'),
      color: theme.palette.primary[500],
      value: cronoColl.workInstructions[workIndex].workDesvPad,
    },
    {
      title: t('collect.cards.workstation.timeSummary.average'),
      color: theme.palette.primary[500],
      value: cronoColl.workInstructions[workIndex].workAverage,
    },
  ];

  const headersOperator: TableProps['headers'] = [
    {
      children: t('collect.cards.workstation.registration'),
      props: { align: 'right', sx: { width: '8.8125rem', maxWidth: '8.8125rem' } },
    },
    {
      children: t('collect.cards.workstation.operator'),
      props: { align: 'left', sx: { width: '86.75rem', maxWidth: '86.75rem' } },
    },
  ];

  const tableOperator = (index: number): TableProps['data'] => {
    return [
      [
        {
          children: cronoColl?.workInstructions[index].workOperatorRegistration,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: cronoColl?.workInstructions[index].workOperatorName,
          props: { align: 'left', sx: { ...sxDefault } },
        },
      ],
    ];
  };

  const samplesSubtitles = [
    { color: '#14C850', text: `${t(cardWorkstationEnum.Inside)}` },
    { color: '#E51E2A', text: `${t(cardWorkstationEnum.Outside)}` },
    { color: '#FF8200', text: `Outliers` },
  ];

  const textAmplitudeAlert = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '.37rem', justifyContent: 'center' }}>
      <AlertCollectIcon />
      {t('collect.cards.amplitudeAlert.card')}
    </Box>
  );

  // const roundUp = (num: number) => Math.ceil(num * 100) / 100;

  return (
    <Card heightChange={changeHeight} title={t('workInstructions.workstations.title')}>
      <Box sx={{ marginBottom: '2rem', display: 'flex', gap: '.5rem' }}>
        <Subtitles title={cardWorkstationEnum.Subtitle} subtitles={samplesSubtitles} />
        <CronoTooltip
          direction="bottom"
          text={t('collect.cards.workstation.subtitlesDesc')}
          formIsValid={false}
        >
          <IconButton>
            <InfoIcon fontSize="small" />
          </IconButton>
        </CronoTooltip>
      </Box>
      <Stack spacing={4}>
        {cronoColl?.workInstructions?.map((work: IDataCollect, index) => (
          <Accordion
            expanded={expandedIndex === index}
            onChange={(isExpanded) => {
              setExpandedIndex(isExpanded ? index : null);
              setChangeHeight(!changeHeight);
            }}
            key={work.workId}
            codTitle={
              Number(work.workAcronym) < 10 ? `P0${work.workAcronym}` : `P${work.workAcronym}`
            }
            title={work.workName}
          >
            <ContentWrapper>
              <TitleWorkName style={{ marginLeft: '0 !important' }}>
                {t('collect.cards.workstation.operatorData')}
              </TitleWorkName>
              <Table headers={headersOperator} data={tableOperator(index)} />
              <TitleWorkName style={{ marginTop: '1rem !important', marginLeft: '0 !important' }}>
                {t('collect.cards.workstation.sample')}
              </TitleWorkName>
              {/* <Subtitles subtitles={samplesSubtitles} /> */}

              {(() => {
                const onlyValuesSamples = AbstractSamplesValues(work.samples);

                //outlier
                const minOutlier = Math.min(...onlyValuesSamples);
                const maxOutlier = Math.max(...onlyValuesSamples);

                const outlierIndexes = new Set<number>();
                const firstMinIndex = onlyValuesSamples.findIndex((v) => v === minOutlier);
                const firstMaxIndex = onlyValuesSamples.findIndex(
                  (v, i) => v === maxOutlier && i !== firstMinIndex
                );

                if (firstMinIndex !== -1) outlierIndexes.add(firstMinIndex);
                if (firstMaxIndex !== -1) outlierIndexes.add(firstMaxIndex);

                const { min, max } = CalcDisposalMedia({ values: onlyValuesSamples });
                const valuesDisposal = onlyValuesSamples.map((value) => {
                  const bigValue = new BigNumber(value);
                  const isDisposal = bigValue.isLessThan(min) || bigValue.isGreaterThan(max);
                  return {
                    value,
                    isDisposal,
                  };
                });

                const firstTenValues = valuesDisposal.slice(0, 10);
                const firtsTenValuesHeader: TableProps['headers'] = firstTenValues.map(
                  (sample, index) => ({
                    children: `${t('collect.cards.workstation.sample')} ${(index + 1).toString().padStart(2, '0')}`,
                    props: {
                      align: 'right',
                      sx: {
                        minWidth: '10%',
                        width: '10%',
                        backgroundColor: outlierIndexes.has(index)
                          ? theme.palette.moduleIcons.iconEquipamentos
                          : sample.isDisposal
                            ? '#E51E2A'
                            : '#14C850',
                        borderBottom: 'none !important',
                        borderRight: `${index !== firstTenValues.length - 1 ? `2px solid ${sample.isDisposal ? '#F37079' : '#D9F9B3'} !important` : ''}`,
                      },
                    },
                  })
                );

                const firstTenValuesTable: TableProps['data'] = [
                  firstTenValues.map((sample, index) => ({
                    children: Number(sample.value).toFixed(2),
                    props: {
                      align: 'right',
                      sx: {
                        border: 'transparent !important',
                        minWidth: '10%',
                        width: '10%',
                        // backgroundColor: theme.palette.table?.darkLine,
                        borderRight:
                          index === firstTenValues.length - 1
                            ? ''
                            : `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
                      },
                    },
                  })),
                ];

                const remainingValues = valuesDisposal.slice(10);

                const totalColumns = 10;
                const ghostCount = totalColumns - remainingValues.length;
                const ghostColumns = Array.from({ length: ghostCount }).map(() => ({
                  value: '',
                  isDisposal: false,
                }));

                const allRemaining = [...remainingValues, ...ghostColumns];

                const remainingValuesHeader: TableProps['headers'] = allRemaining.map(
                  (sample, index) => {
                    const isGhost = sample.value === '';
                    const isLastReal = index === remainingValues.length - 1;

                    return {
                      children: isGhost
                        ? ''
                        : `${t('collect.cards.workstation.sample')} ${(index + 11).toString()}`,
                      props: {
                        align: 'right',
                        sx: {
                          minWidth: '10%',
                          width: '10%',
                          backgroundColor: outlierIndexes.has(index + 10)
                            ? theme.palette.moduleIcons.iconEquipamentos
                            : isGhost
                              ? theme.palette.modal?.background
                              : sample.isDisposal
                                ? '#E51E2A'
                                : '#14C850',
                          borderBottom: 'transparent !important',
                          borderRight:
                            isGhost || isLastReal
                              ? 'none !important'
                              : `2px solid ${sample.isDisposal ? '#F37079' : '#D9F9B3'} !important`,
                          ...(isLastReal ? { borderTopRightRadius: '8px' } : {}),
                        },
                      },
                    };
                  }
                );

                const remainingValuesTable: TableProps['data'] = [
                  allRemaining.map((sample, index) => {
                    const isGhost = sample.value === '';
                    const isLastReal = index === remainingValues.length - 1;

                    return {
                      children: !isGhost && Number(sample.value).toFixed(2),
                      props: {
                        align: 'right',
                        sx: {
                          border: 'transparent !important',
                          minWidth: '10%',
                          width: '10%',
                          backgroundColor: isGhost ? theme.palette.modal?.background : null,
                          borderRight:
                            isGhost || isLastReal
                              ? 'none'
                              : `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
                        },
                      },
                    };
                  }),
                ];

                return (
                  <>
                    <div style={{ width: '100%' }}>
                      <Table headers={firtsTenValuesHeader} data={firstTenValuesTable} />
                    </div>
                    {remainingValues.length > 0 && (
                      <div style={{ width: '100%' }}>
                        <Table headers={remainingValuesHeader} data={remainingValuesTable} />
                      </div>
                    )}
                  </>
                );
              })()}

              <TitleWorkName style={{ marginTop: '1rem !important', marginLeft: '0 !important' }}>
                {t('collect.cards.workstation.observation')}
              </TitleWorkName>

              <TextField
                id="description-input"
                fullWidth
                value={work.workDescription}
                label={t('collect.cards.workstation.description')}
                multiline
                rows={3}
                variant="outlined"
                inputProps={{
                  maxLength: 250,
                }}
                disabled
                helperText={
                  <>
                    <FormHelperText>
                      <Grid2 container spacing={4} sx={{ flexGrow: 1 }}>
                        <Grid2 size={12} sx={{ textAlign: 'right' }}>
                          {`${work.workDescription.length}/${250}`}
                        </Grid2>
                      </Grid2>
                    </FormHelperText>
                  </>
                }
              />

              <CardsWrapper>
                <Grid2
                  fontFamily="Inter"
                  sx={{ width: '100%', justifyContent: 'space-around' }}
                  container
                  // spacing={.5}
                >
                  <Grid2 size={2}>
                    <Resume
                      large
                      color={propsCards(index)[0].color}
                      text={propsCards(index)[0].title}
                      value={propsCards(index)[0].value}
                    />
                  </Grid2>
                  <Grid2 size={2}>
                    <Resume
                      large
                      color={propsCards(index)[1].color}
                      text={propsCards(index)[1].title}
                      value={propsCards(index)[1].value}
                    />
                  </Grid2>
                  <Grid2 size={2}>
                    <Resume
                      large
                      color={propsCards(index)[2].color}
                      text={propsCards(index)[2].title}
                      value={propsCards(index)[2].value}
                      textColor={propsCards(index)[2].value > 3 ? theme.palette.grey[900] : ''}
                      secondText={propsCards(index)[2].value > 3 ? textAmplitudeAlert : null}
                    />
                  </Grid2>
                  <Grid2 size={2}>
                    <Resume
                      large
                      color={propsCards(index)[3].color}
                      text={propsCards(index)[3].title}
                      value={propsCards(index)[3].value}
                    />
                  </Grid2>
                  <Grid2 size={2}>
                    <Resume
                      large
                      // isHorizontal
                      color={propsCards(index)[4].color}
                      text={propsCards(index)[4].title}
                      value={propsCards(index)[4].value}
                    />
                  </Grid2>
                </Grid2>
              </CardsWrapper>

              <Table
                minWidth="1400px"
                headers={handleOthersHeader()}
                data={handleSamplesBody([
                  work.workAverage.toFixed(2),
                  work.workHcLine,
                  work.workFrequency,
                  work.workEfficiency.toFixed(0) + '%',
                  work.workEs.toFixed(2),
                  work.workYield + '%',
                  work.workYs.toFixed(2),
                  work.workNormalizedTime.toFixed(2),
                  work.workUph.toFixed(0),
                  work.workStandardTime.toFixed(2),
                  // roundUp(Number(work.workStandardTime)).toFixed(2),
                ])}
              />
            </ContentWrapper>
          </Accordion>
        ))}
      </Stack>
    </Card>
  );
}

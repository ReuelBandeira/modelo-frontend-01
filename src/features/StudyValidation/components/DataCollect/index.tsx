import { Accordion } from '@/components/UI/Accordion';
import { Card } from '@/components/UI/Card';
import { Table, TableProps } from '@/components/UI/Table';

import { Resume } from '@/components/Resume';
import { Subtitles } from '@/components/Subtitles';
import { TitleWorkNameStudy } from '@/components/UI/Accordion/styles';
import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';
import { cardDataCollectEnum, cardWorkstationEnum } from '@/features/DataCollection/enums/cards';
import { useTable } from '@/features/StudyValidation/components/DataCollect/hooks/useTable';
import {
  CardsWrapper,
  ContentWrapper,
} from '@/features/StudyValidation/components/DataCollect/styles';
import { AbstractSamplesValues } from '@/utils/AbstractSamplesValues';
import { CalcDisposalMedia } from '@/utils/CalcDisposalMedia';
import {
  Box,
  FormHelperText,
  Grid2,
  IconButton,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import { Stack } from '@mui/system';
import BigNumber from 'bignumber.js';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StudyResponse } from '../Study/types/study';
import { IDataCollect } from '@/interfaces/Cronoanalysis/IDataCollect';
import { AlertCollectIcon } from '@/assets/icons/alertCollect';
// import { CronoTooltip } from '@/components/UI/Tooltip';
// import { InfoIcon } from 'lucide-react';
import { DispersionChart } from './chart';
import { InfoIcon } from '@/assets/icons/infoIcon';

import InvalidImg from '@/assets/icons/invalid.svg';
import ValidImg from '@/assets/icons/valid.svg';
import { Button } from '@/components/UI';
import { ActionsEnum } from '@/features/Cronoanalysis/enums/tables';
import AddIcon from '@mui/icons-material/Add';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { AxiosError } from 'axios';
import { GetAvnavIds } from '@/services/AvNav/get-avnav-ids';
import { alert } from '@/store/alert';
import { MenuTimeIcon } from '@/assets/icons/menu-time';

type StudyValidationProps = {
  dataCollect?: GetCronoanalysisContent;
  dataStudy?: StudyResponse;
  isLoading: boolean;
};

export function DataCollect({ dataStudy, dataCollect, isLoading }: StudyValidationProps) {
  const { t, i18n } = useTranslation();
  const navigate = useSafeNavigate();
  const isPtBR = i18n.language === 'pt-BR' || i18n.language === 'pt';
  const decimalSeparator = isPtBR ? ',' : '.';
  const theme = useTheme();
  const { handleSamplesBody, handleOthersHeader } = useTable();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const headersDataCollect = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: t('collect.cards.dataCollect.studyOver'),
        props: { align: 'left', sx: { width: '74rem', maxWidth: '60rem' } },
      },
      {
        children: t('collect.cards.dataCollect.shift'),
        props: { align: 'right', sx: { width: '18.56rem', maxWidth: '18.56rem' } },
      },
      {
        children: t('collect.cards.dataCollect.studyReview'),
        props: { align: 'right', sx: { width: '16rem', maxWidth: '16rem' } },
      },
    ];
    return list;
  }, [i18n.language]);

  const sxDefault = useMemo(
    () => ({
      borderWidth: 0,
      // backgroundColor: theme.palette.initial?.bgScreem,
      fontSize: '.875rem !important',
      color: theme.palette.table?.fontActive,
      height: '2.625rem',
    }),
    [theme.palette.mode]
  );
  const tableDataCollect = useMemo(() => {
    const list: TableProps['data'] = [
      [
        {
          children:
            dataCollect?.cronStudyConducted === 'Production'
              ? `${t(cardDataCollectEnum.Production)}`
              : dataCollect?.cronStudyConducted,
          props: {
            align: 'left',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: dataCollect?.shift.shiName,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: dataCollect?.cronStudyReview,
          props: { align: 'right', sx: { ...sxDefault } },
        },
      ],
    ];
    return list;
  }, [dataCollect, t, i18n.language, theme.palette.mode]);

  const propsCards = (workIndex: number) => [
    {
      title: t('collect.cards.workstation.timeSummary.maximum'),
      color: theme.palette.primary[500],
      value: dataCollect?.workInstructions[workIndex].workMaximum,
    },
    {
      title: t('collect.cards.workstation.timeSummary.minimum'),
      color: theme.palette.primary[500],
      value: dataCollect?.workInstructions[workIndex].workMinimum,
    },
    {
      title: t('collect.cards.workstation.timeSummary.amplitude'),
      color:
        dataCollect?.workInstructions[workIndex].workAmplitude > 3
          ? theme.palette.warning[500]
          : theme.palette.purple.main,
      value: dataCollect?.workInstructions[workIndex].workAmplitude,
    },
    {
      title: t('collect.cards.workstation.timeSummary.standardDeviation'),
      color: theme.palette.primary[500],
      value: dataCollect?.workInstructions[workIndex].workDesvPad,
    },
    {
      title: t('collect.cards.workstation.timeSummary.average'),
      color: theme.palette.primary[500],
      value: dataCollect?.workInstructions[workIndex].workAverage,
    },
  ];

  const headersOperator = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: t('collect.cards.workstation.registration'),
        props: { align: 'right', sx: { width: '8.8125rem', maxWidth: '8.8125rem' } },
      },
      {
        children: t('collect.cards.workstation.operator'),
        props: { align: 'left', sx: { width: '86.75rem', maxWidth: '86.75rem' } },
      },
    ];
    return list;
  }, [i18n.language]);

  const tableOperator = (index: number): TableProps['data'] => {
    return [
      [
        {
          children: dataCollect?.workInstructions[index].workOperatorRegistration,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: dataCollect?.workInstructions[index].workOperatorName,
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

  const workSubtitle = [
    { color: <img src={ValidImg} />, text: `${t(cardWorkstationEnum.Valid)}` },
    { color: <img src={InvalidImg} />, text: `${t(cardWorkstationEnum.Invalid)}` },
    { color: <AlertCollectIcon />, text: `${t(cardWorkstationEnum.Amplitude)}` },
  ];

  const textAmplitudeAlert = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '.37rem', justifyContent: 'center' }}>
      <AlertCollectIcon />
      {t('collect.cards.amplitudeAlert.card')}
    </Box>
  );

  const handleRedirectRecollcetionByPost = (workId: number) => {
    navigate(`/cronoanalysis/recollection/create-from-post?cronId=${dataCollect?.cronId}`, {
      state: {
        cronId: dataCollect?.cronId,
        owner: dataStudy?.cronoanalysisRequestDto?.owner.keyUseName,
        cronWorkstationId: workId,
      },
    });
  };

  const handleAlert = async (cronId: number, workstationId: number) => {
    try {
      const response = await GetAvnavIds({
        cronId: cronId,
        workId: workstationId,
      });

      if (response?.status === 1) {
        alert.confirm(
          t('avnav.alerts.draft.title'),
          t('avnav.alerts.draft.subTitle'),
          () => {
            navigate(`/avnav/analysis?cronId=${cronId}&workId=${workstationId}`, {
              state: { cronId: cronId, workId: workstationId },
            });
          },
          () => {
            navigate(`/avnav/analysis?cronId=${cronId}`, {
              state: { cronId: cronId },
            });
          },
          {
            confirmText: t('avnav.alerts.draft.confirm'),
            cancelText: t('avnav.alerts.draft.selectPost'),
            cancelMode: 'primary',
            onThirdOption: () => {
              // Sair
            },
            thirdOptionText: t('avnav.alerts.draft.deny'),
          }
        );
      } else if (response?.status === 3) {
        alert.confirm(
          t('avnav.alerts.newAvNav.title'),
          t('avnav.alerts.newAvNav.subTitle'),
          () => {
            navigate(`/avnav/analysis?cronId=${cronId}&workId=${workstationId}`, {
              state: { cronId: cronId, workId: workstationId },
            });
          },
          () => {
            navigate(`/avnav/analysis?cronId=${cronId}`, {
              state: { cronId: cronId },
            });
          },
          {
            confirmText: t('avnav.alerts.newAvNav.confirm'),
            cancelText: t('avnav.alerts.newAvNav.selectPost'),
            cancelMode: 'primary',
            onThirdOption: () => {
              // Sair
            },
            thirdOptionText: t('avnav.alerts.newAvNav.deny'),
          }
        );
      } else if (response?.status === 5) {
        alert.confirm(
          t('avnav.alerts.newAvNav.title'),
          t('avnav.alerts.newAvNav.subTitle'),
          () => {
            navigate(`/avnav/analysis?cronId=${cronId}&workId=${workstationId}`, {
              state: { cronId: cronId, workId: workstationId },
            });
          },
          () => {
            navigate(`/avnav/analysis?cronId=${cronId}`, {
              state: { cronId: cronId },
            });
          },
          {
            confirmText: t('avnav.alerts.newAvNav.confirm'),
            cancelText: t('avnav.alerts.newAvNav.selectPost'),
            cancelMode: 'primary',
            onThirdOption: () => {
              // Sair
            },
            thirdOptionText: t('avnav.alerts.newAvNav.deny'),
          }
        );
      }
    } catch (err) {
      const error = err as AxiosError<{ message?: string; error?: string }>;
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        t('avnav.toast.error');
      if (errorMessage === 'Cronoanalysis Study not exists.') {
        navigate(`/avnav/analysis?cronId=${cronId}&workId=${workstationId}`, {
          state: { cronId: cronId, workId: workstationId },
        });
      }
    }
  };

  return (
    <>
      <Card title={t('collect.cards.dataCollect.title')}>
        <Box sx={{ boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12) !important' }}>
          <Table headers={headersDataCollect} isLoading={isLoading} data={tableDataCollect} />
        </Box>
      </Card>
      <Card title={t('workInstructions.workstations.title')}>
        <Box sx={{ display: 'flex', flexDirection: 'column', marginBottom: '2rem', gap: '1rem' }}>
          <Box sx={{ display: 'flex', gap: '.5rem' }}>
            <Subtitles title={cardWorkstationEnum.Subtitle} subtitles={samplesSubtitles} />
            <Tooltip
              title={
                <Typography sx={{ maxWidth: 290, whiteSpace: 'pre-line' }}>
                  {t('collect.cards.workstation.subtitlesDesc')}
                </Typography>
              }
              arrow
              placement="bottom"
            >
              <IconButton>
                <InfoIcon />
              </IconButton>
            </Tooltip>
          </Box>
          <Subtitles title={cardWorkstationEnum.WorkSubtitle} subtitles={workSubtitle} />
        </Box>
        {!isLoading && (
          <Stack spacing={4}>
            {dataCollect?.workInstructions.map((work: IDataCollect, index) => (
              <Accordion
                expanded={expandedIndex === index}
                onChange={(isExpanded) => {
                  setExpandedIndex(isExpanded ? index : null);
                }}
                key={work.workId}
                codTitle={
                  Number(work.workAcronym) < 10 ? `P0${work.workAcronym}` : `P${work.workAcronym}`
                }
                title={work.workName}
              >
                <ContentWrapper>
                  <TitleWorkNameStudy style={{ marginLeft: '0px !important' }}>
                    {dataCollect.cronStatus === 3 ? (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          width: '100%',
                        }}
                      >
                        {t('collect.cards.workstation.operatorData')}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '16px',
                          }}
                        >
                          <Button
                            startIcon={<MenuTimeIcon />}
                            buttonType="simple"
                            variant="contained"
                            onClick={() => {
                              handleRedirectRecollcetionByPost(work.workId);
                            }}
                          >
                            {t('temp.button.new')}
                          </Button>
                          <Button
                            buttonType="simple"
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={() => handleAlert(dataCollect.cronId, work.workId)}
                          >
                            {t(ActionsEnum.AvNav)}
                          </Button>
                        </div>
                      </div>
                    ) : (
                      t('collect.cards.workstation.operatorData')
                    )}
                  </TitleWorkNameStudy>
                  <Table headers={headersOperator} data={tableOperator(index)} />

                  <TitleWorkNameStudy
                    style={{ marginTop: '1rem !important', marginLeft: '0 !important' }}
                  >
                    {t('collect.cards.workstation.sample')}
                  </TitleWorkNameStudy>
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
                    const firtsTenValuesHeader = useMemo(() => {
                      const list: TableProps['headers'] = firstTenValues.map((sample, index) => ({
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
                      }));
                      return list;
                    }, [i18n.language]);
                    const firstTenValuesTable = useMemo(() => {
                      const list: TableProps['data'] = [
                        firstTenValues.map((sample, index) => ({
                          children: Number(sample.value).toFixed(2).replace('.', decimalSeparator),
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
                                  : // : `2px solid ${theme.palette.grey[100]} `,
                                    `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
                            },
                          },
                        })),
                      ];
                      return list;
                    }, [i18n.language, theme.palette.mode]);

                    const remainingValues = valuesDisposal.slice(10);

                    const totalColumns = 10;
                    const ghostCount = totalColumns - remainingValues.length;
                    const ghostColumns = Array.from({ length: ghostCount }).map(() => ({
                      value: '',
                      isDisposal: false,
                    }));

                    const allRemaining = [...remainingValues, ...ghostColumns];

                    const remainingValuesHeader = useMemo(() => {
                      const list: TableProps['headers'] = allRemaining.map((sample, index) => {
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
                                ? 'orange'
                                : isGhost
                                  ? theme.palette.modal?.background
                                  : sample.isDisposal
                                    ? '#E51E2A'
                                    : '#14C850',
                              border: 'transparent !important',
                              borderRight:
                                isGhost || isLastReal
                                  ? 'none !important'
                                  : `2px solid ${sample.isDisposal ? '#F37079' : '#D9F9B3'} !important`,
                              ...(isLastReal ? { borderTopRightRadius: '8px' } : {}),
                            },
                          },
                        };
                      });
                      return list;
                    }, [remainingValues, i18n.language]);

                    const remainingValuesTable = useMemo(() => {
                      const list: TableProps['data'] = [
                        allRemaining.map((sample, index) => {
                          const isGhost = sample.value === '';
                          const isLastReal = index === remainingValues.length - 1;

                          return {
                            children:
                              !isGhost &&
                              Number(sample.value).toFixed(2).replace('.', decimalSeparator),
                            props: {
                              align: 'right',
                              sx: {
                                border: 'transparent !important',
                                minWidth: '10%',
                                width: '10%',
                                backgroundColor: isGhost ? theme.palette.modal?.background : null,
                                // : theme.palette.table?.darkLine,
                                borderRight:
                                  isGhost || isLastReal
                                    ? 'none'
                                    : `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
                              },
                            },
                          };
                        }),
                      ];
                      return list;
                    }, [remainingValues, i18n.language, theme.palette.mode]);

                    return (
                      <>
                        <div style={{ width: '100%' }}>
                          <Table headers={firtsTenValuesHeader} data={firstTenValuesTable} />
                        </div>
                        {remainingValues.length > 0 && (
                          <div style={{ width: '100%' }}>
                            <Table
                              bgRowTransparent
                              headers={remainingValuesHeader}
                              data={remainingValuesTable}
                            />
                          </div>
                        )}
                      </>
                    );
                  })()}
                  <CardsWrapper>
                    <Grid2
                      fontFamily="Inter"
                      sx={{ width: '100%', justifyContent: 'space-around' }}
                      container
                      spacing={1}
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
                          isHorizontal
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
                      work.workAverage.toFixed(2).replace('.', decimalSeparator),
                      work.workHcLine,
                      work.workFrequency,
                      work.workEfficiency.toFixed(0) + '%',
                      work.workEs.toFixed(2).replace('.', decimalSeparator),
                      work.workYield + '%',
                      work.workYs.toFixed(2).replace('.', decimalSeparator),
                      work.workNormalizedTime.toFixed(2).replace('.', decimalSeparator),
                      work.workUph.toFixed(0),
                      work.workStandardTime.toFixed(2).replace('.', decimalSeparator),
                      work.workFrequencyProduct,
                    ])}
                  />

                  {work.workDescription && (
                    <>
                      <TitleWorkNameStudy
                        style={{ marginTop: '1rem !important', marginLeft: '0 !important' }}
                      >
                        {t('collect.cards.workstation.observation')}
                      </TitleWorkNameStudy>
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
                    </>
                  )}
                  {!!dataStudy?.listDispersal && !!dataStudy.cronoanalysisRequestDto && (
                    <DispersionChart
                      media={dataStudy.cronoanalysisRequestDto?.workInstructions[index].workAverage}
                      data={dataStudy.listDispersal[index]}
                    />
                  )}
                </ContentWrapper>
              </Accordion>
            ))}
          </Stack>
        )}
      </Card>
    </>
  );
}

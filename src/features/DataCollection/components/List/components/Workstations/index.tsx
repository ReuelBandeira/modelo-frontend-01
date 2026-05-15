import { DataCollectionSchema } from '@/features/validations/DataCollection';
import {
  Box,
  Grid2,
  IconButton,
  Stack,
  SxProps,
  TextField,
  Theme,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import { Controller, useFieldArray, useFormContext, useWatch } from 'react-hook-form';
import { Title } from '../styles';
import { Container } from './styles';
import { SampleFields } from './Samples';
import { Summaries } from './Summaries';
// import { CalcDisposalMedia } from '@/utils/CalcDisposalMedia';
import BigNumber from 'bignumber.js';

import InvalidImg from '@/assets/icons/invalid.svg';
import ValidImg from '@/assets/icons/valid.svg';
import { Card } from '@/components/UI/Card';
import { Accordion } from '@/components/UI/Accordion';
// import InputMask from 'react-input-mask';
import { MaskedInput } from '@/components/MaskedInput';
import {
  // cardDataCollectYieldEnum,
  cardWorkstationEnum,
} from '@/features/DataCollection/enums/cards';
import { useTranslation } from 'react-i18next';
import { useEffect, useMemo, useState } from 'react';
import { AlertCollectIcon } from '@/assets/icons/alertCollect';
import { useRangeStore } from '@/store/range';
import { CloseIcon } from '@/assets/icons/close';
import { Table, TableProps } from '@/components/UI/Table';
import { Subtitles } from '@/components/Subtitles';
import { InfoIcon } from '@/assets/icons/infoIcon';
// import { CronoTooltip } from '@/components/UI/Tooltip';
// import { InfoIcon } from 'lucide-react';

export const Workstations = () => {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const { control, getValues, setValue } = useFormContext<DataCollectionSchema>();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [enableLazyRender, setEnableLazyRender] = useState(false);

  const posts = useRangeStore((state) => state.posts);

  const subtitles = [
    { color: '#14C850', text: `${t(cardWorkstationEnum.Inside)}` },
    { color: '#E51E2A', text: `${t(cardWorkstationEnum.Outside)}` },
    { color: '#FF8200', text: `Outliers` },
  ];

  const workSubtitle = [
    { color: <img src={ValidImg} />, text: `${t(cardWorkstationEnum.Valid)}` },
    { color: <img src={InvalidImg} />, text: `${t(cardWorkstationEnum.Invalid)}` },
    { color: <AlertCollectIcon />, text: `${t(cardWorkstationEnum.Amplitude)}` },
  ];

  const { fields: workstations } = useFieldArray({
    control,
    name: 'WorkInstructions',
  });

  useEffect(() => {
    workstations.forEach((_, index) => {
      const samples = getValues(`WorkInstructions.${index}.samples`) || [];

      const values = samples.map((s) => Number(s.samValue)).filter((v) => !isNaN(v) && v !== 0);

      if (values.length <= 2) {
        setValue(`WorkInstructions.${index}.workExceededAmplitude`, false);
        return;
      }

      const min = Math.min(...values);
      const max = Math.max(...values);
      const range = new BigNumber(max).minus(min);

      setValue(`WorkInstructions.${index}.workExceededAmplitude`, range.gt(3));
    });
  }, [workstations.length]);

  const isWorkstationComplete = (workstationIndex: number) => {
    const workstation = getValues(`WorkInstructions.${workstationIndex}`);
    const freq = getValues(`WorkInstructions.${workstationIndex}.workFrequencyProduct`);

    if (!workstation) {
      console.warn(
        `[Validation] Workstation index ${workstationIndex}: Falha na validação. Objeto de dados não encontrado.`
      );
      return false;
    }

    if (Number(freq) < 1) {
      console.warn(
        `Frquência de produto inválida na estação de trabalho índice ${workstationIndex}: ${freq}. Deve ser no mínimo 1.`
      );
      return false;
    }

    if (
      !workstation.workOperatorRegistration ||
      workstation.workOperatorRegistration.trim() === ''
    ) {
      console.warn(
        `[Validation] Workstation index ${workstationIndex}: Falha na validação. Campo 'workOperatorRegistration' está faltando.`
      );
      return false;
    }
    if (!workstation.workOperatorName || workstation.workOperatorName.trim() === '') {
      console.warn(
        `[Validation] Workstation index ${workstationIndex}: Falha na validação. Campo 'workOperatorName' está faltando.`
      );
      return false;
    }

    const shouldHaveWorkDescription = getValues(
      `WorkInstructions.${workstationIndex}.workExceededAmplitude`
    );

    if (shouldHaveWorkDescription) {
      if (!workstation.workDescription || workstation.workDescription.trim() === '') {
        console.warn(
          `[Validation] Workstation index ${workstationIndex}: Falha na validação. Campo 'workDescription' é obrigatório (pois 'workExceededAmplitude' é true) mas não foi preenchido.`
        );
        return false;
      }
    }

    for (const [index, sample] of workstation.samples.entries()) {
      const isSampleValid = sample && sample.samValue >= 1;

      if (!isSampleValid) {
        console.warn(
          `[Validation] Workstation index ${workstationIndex}: Falha na validação. A amostra no índice ${index} é inválida.`,
          { sampleData: sample }
        );
        return false;
      }
    }

    console.log(
      `[Validation] Workstation index ${workstationIndex}: Todos os campos obrigatórios foram preenchidos corretamente.`
    );
    return true;
  };

  const alertRangeText = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '.37rem' }}>
      <AlertCollectIcon />
      {t('collect.cards.amplitudeAlert.title')}
    </Box>
  );

  const exceededAmplitudes = useWatch({
    control,
    name: 'WorkInstructions',
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setEnableLazyRender(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const headerDataPost = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: t(cardWorkstationEnum.LineHc),
        props: {
          align: 'left',
          sx: {
            width: '26.25rem',
          },
        },
      },
      {
        children: t(cardWorkstationEnum.QtdPosts),
        props: {
          align: 'right',
          sx: {
            width: '26.25rem',
          },
        },
      },
      {
        children: t(cardWorkstationEnum.Effi),
        props: {
          align: 'right',
          sx: {
            width: '26.25rem',
          },
        },
      },
      {
        children: 'Yield',
        props: {
          align: 'right',
          sx: {
            width: '26.25rem',
          },
        },
      },
    ];
    return list;
  }, [i18n.language]);

  const tableData = (workIndex: number) => {
    const hcLineField = getValues(`WorkInstructions.${workIndex}.workHcLine`);
    const qtdPostsField = getValues(`WorkInstructions.${workIndex}.workFrequency`);
    const yieldField = getValues(`WorkInstructions.${workIndex}.workYield`);
    const effiField = getValues(`WorkInstructions.${workIndex}.workEfficiency`);

    const sxDefault: SxProps<Theme> = {
      borderWidth: 0,
      backgroundColor: theme.palette.default.whiteBlack,
    };
    const list: TableProps['data'] = [
      [
        {
          children: hcLineField,
          props: {
            align: 'left',
            sx: {
              ...sxDefault,
              borderBottomLeftRadius: '8px',
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: qtdPostsField,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: effiField + '%',
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: Number(yieldField) / 100 + '%',
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderBottomRightRadius: '8px',
              paddingBlock: '5px !important',
            },
          },
        },
      ],
    ];
    return list;
  };

  return (
    !!workstations &&
    workstations.length > 0 && (
      <Card
        noMarginTop
        title={t(cardWorkstationEnum.Title)}
        secondTitle={posts.length > 0 && alertRangeText}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', marginBottom: '2rem', gap: '1rem' }}>
          <Box sx={{ display: 'flex', gap: '.5rem' }}>
            <Subtitles title={cardWorkstationEnum.Subtitle} subtitles={subtitles} />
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
            {/* <CronoTooltip
              direction="bottom"
              text={t('collect.cards.workstation.subtitlesDesc')}
              formIsValid={false}
            >
              <IconButton>
                <InfoIcon fontSize="small" />
              </IconButton>
            </CronoTooltip> */}
          </Box>
          <Subtitles title={cardWorkstationEnum.WorkSubtitle} subtitles={workSubtitle} />
        </Box>
        <Container>
          {workstations.map((workstation, workstationIndex) => {
            const isComplete = isWorkstationComplete(workstationIndex);
            const iconValidate = isComplete ? <img src={ValidImg} /> : <img src={InvalidImg} />;
            const shouldShowDescription =
              exceededAmplitudes?.[workstationIndex]?.workExceededAmplitude;
            let workAcronym: any = workstation.workAcronym;
            const isWorkstationNumber = !isNaN(workAcronym);
            const isCollectDisabled = exceededAmplitudes?.[workstationIndex]?.workCollect === true;

            if (isWorkstationNumber) {
              let num = Number(workAcronym);
              workAcronym = num < 10 ? `P0${num}` : `P${num}`;
            }

            return (
              <Accordion
                codTitle={workAcronym}
                title={workstation.workName}
                secondIcon={iconValidate}
                thirdIcon={posts.includes(workstationIndex) ? <AlertCollectIcon /> : null}
                key={workstationIndex}
                shouldLazyRender={enableLazyRender}
                expanded={expandedIndex === workstationIndex}
                onChange={(isExpanded) => {
                  setExpandedIndex(isExpanded ? workstationIndex : null);
                }}
              >
                <Grid2 container>
                  <Grid2 size={12}>
                    <Stack spacing={1.5}>
                      <Title>{t(cardWorkstationEnum.PostData)}</Title>
                      <Table headers={headerDataPost} data={tableData(workstationIndex)} />
                      <Title>{t(cardWorkstationEnum.OperatorData)}</Title>
                      <Grid2 container spacing={2} sx={{ flexGrow: 1 }}>
                        <Grid2 size={3}>
                          <Controller
                            name={`WorkInstructions.${workstationIndex}.workOperatorRegistration`}
                            control={control}
                            render={({ field, fieldState }) => (
                              <Tooltip
                                title={t('recollection.requestData.tooltip.postNotSelected')}
                                disableHoverListener={isCollectDisabled}
                                disableInteractive={isCollectDisabled}
                                disableFocusListener={isCollectDisabled}
                              >
                                <TextField
                                  {...field}
                                  fullWidth
                                  id="OperatorCod-input"
                                  label={t(cardWorkstationEnum.Registration)}
                                  value={field.value || ''}
                                  error={!!fieldState.error}
                                  disabled={!isCollectDisabled}
                                  helperText={fieldState.error?.message}
                                  InputProps={{
                                    inputComponent: MaskedInput as any,
                                    inputProps: {
                                      mask: '000000000000000',
                                      name: field.name,
                                      onAccept: field.onChange,
                                    },
                                    endAdornment: !!field.value && isCollectDisabled ? (
                                      <CloseIcon
                                        style={{ cursor: 'pointer', marginRight: '0.5rem' }}
                                        onClick={() => {
                                          field.onChange('');
                                        }}
                                      />
                                    ) : null,
                                  }}
                                />
                              </Tooltip>
                            )}
                          />
                        </Grid2>
                        <Grid2 size={9}>
                          <Controller
                            name={`WorkInstructions.${workstationIndex}.workOperatorName`}
                            control={control}
                            render={({ field, fieldState }) => (
                              <Tooltip
                                title={t('recollection.requestData.tooltip.postNotSelected')}
                                disableHoverListener={isCollectDisabled}
                                disableInteractive={isCollectDisabled}
                                disableFocusListener={isCollectDisabled}
                              >
                                <TextField
                                  {...field}
                                  id="OperatorName-input"
                                  label={t(cardWorkstationEnum.Operator)}
                                  value={field.value || ''}
                                  error={!!fieldState.error}
                                  disabled={!isCollectDisabled}
                                  helperText={fieldState.error?.message}
                                  sx={{ width: '100%' }}
                                  onKeyDown={(e) => {
                                    if (/[0-9!@#$%^&*()_+={}\[\]:;<>,.?/~`|\\-]/.test(e.key)) {
                                      e.preventDefault();
                                    }
                                    if (e.key === ' ' && !field.value) {
                                      e.preventDefault();
                                    }
                                  }}
                                  slotProps={{ htmlInput: { maxLength: 120 } }}
                                  InputProps={{
                                    endAdornment: !!field.value && isCollectDisabled ? (
                                      <CloseIcon
                                        style={{ cursor: 'pointer', marginRight: '0.5rem' }}
                                        onClick={() => {
                                          field.onChange('');
                                        }}
                                      />
                                    ) : null,
                                  }}
                                />
                              </Tooltip>
                            )}
                          />
                        </Grid2>
                      </Grid2>
                      <SampleFields
                        workstationIndex={workstationIndex}
                        isCollectDisabled={isCollectDisabled}
                      />
                    </Stack>
                  </Grid2>
                  <Grid2 size={12}>
                    <Stack spacing={4}>
                      <Title>{t(cardWorkstationEnum.TimeSummary)}</Title>
                      <Summaries indexWorkstation={workstationIndex} />
                      {shouldShowDescription && (
                        <>
                          <Title>{t(cardWorkstationEnum.Observations)}</Title>
                          <Controller
                            name={`WorkInstructions.${workstationIndex}.workDescription`}
                            control={control}
                            render={({ field, fieldState }) => (
                              <Tooltip
                                title={t('recollection.requestData.tooltip.postNotSelected')}
                                disableHoverListener={isCollectDisabled}
                                disableInteractive={isCollectDisabled}
                                disableFocusListener={isCollectDisabled}
                              >
                                <TextField
                                  {...field}
                                  id="description-input"
                                  fullWidth
                                  value={field.value || ''}
                                  error={!!fieldState.error}
                                  disabled={!isCollectDisabled}
                                  onChange={(event) => {
                                    const newValue = event.target.value;
                                    if (newValue.startsWith(' ')) return;
                                    field.onChange(newValue);
                                  }}
                                  label={t(cardWorkstationEnum.Description)}
                                  multiline
                                  rows={3}
                                  variant="outlined"
                                  sx={{
                                    width: '67%',
                                  }}
                                  inputProps={{
                                    maxLength: 250,
                                  }}
                                  helperText={
                                    <span
                                      style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        width: '100%',
                                      }}
                                    >
                                      <span style={{ textAlign: 'left' }}>
                                        {!!fieldState.error &&
                                          fieldState.error?.message &&
                                          t(fieldState.error?.message)}
                                      </span>
                                      <span style={{ textAlign: 'right' }}>
                                        {`${getValues(`WorkInstructions.${workstationIndex}.workDescription`)?.length}/250`}
                                      </span>
                                    </span>
                                  }
                                />
                              </Tooltip>
                            )}
                          />
                        </>
                      )}
                    </Stack>
                  </Grid2>
                </Grid2>
              </Accordion>
            );
          })}
        </Container>
      </Card>
    )
  );
};

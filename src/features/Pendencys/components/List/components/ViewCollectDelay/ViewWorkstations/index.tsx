import { Resume } from '@/components/Resume';
import { Subtitles } from '@/components/Subtitles';
import { Accordion } from '@/components/UI/Accordion';
import { CardsWrapper, ContentWrapper, TitleWorkName } from '@/components/UI/Accordion/styles';
import { Card } from '@/components/UI/Card';
import { Table, TableProps } from '@/components/UI/Table';
import { cardWorkstationEnum } from '@/features/DataCollection/enums/cards';
import { GetRequestContent } from '@/features/Requests/types/requests';
import { WorkInstruction } from '@/features/Requests/types/workinstructions';
import { useTable } from '@/features/StudyValidation/components/DataCollect/hooks/useTable';
import { StudyResponse } from '@/features/StudyValidation/components/Study/types/study';
import { AbstractSamplesValues } from '@/utils/AbstractSamplesValues';
import { Theme } from '@emotion/react';
import { Grid2, Stack, SxProps } from '@mui/material';
import { useMemo, useState } from 'react';

type Props = {
  cronoColl: GetRequestContent | undefined;
  dataStudy?: StudyResponse;
};

export function ViewWorkstations({ cronoColl, dataStudy }: Props) {
  const { handleSamplesHeader, handleSamplesBody, handleOthersHeader, splitArrayIntoChunks } =
    useTable();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const sxDefault: SxProps<Theme> = {
    borderWidth: 0,
    backgroundColor: '#F4F4F4',
    fontSize: '.875rem !important',
    color: '#5D5D5D',
    height: '2.625rem',
  };

  const propsCards = (workIndex: number) => [
    {
      title: 'Máximo',
      color: '#0050DC',
      value: cronoColl?.workInstructions[workIndex].workMaximum,
    },
    {
      title: 'Mínimo',
      color: '#FDB014',
      value: cronoColl?.workInstructions[workIndex].workMinimum,
    },
    {
      title: 'Amplitude',
      color: '#2C007A',
      value: cronoColl?.workInstructions[workIndex].workAmplitude,
    },
    {
      title: 'Desv. Pad',
      color: '#0A0A0A',
      value: cronoColl?.workInstructions[workIndex].workDesvPad,
    },
    {
      title: 'Média',
      color: '#0BC549',
      value: cronoColl?.workInstructions[workIndex].workAverage,
    },
  ];

  const headersOperator = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: 'Matrícula',
        props: { sx: { width: '6.52181rem', maxWidth: '6.52181rem' } },
      },
      {
        children: 'Operador',
        props: { align: 'left', sx: { width: '86.75rem', maxWidth: '86.75rem' } },
      },
    ];
    return list;
  }, []);

  const tableOperator = (index: number): TableProps['data'] => {
    return [
      [
        {
          children: cronoColl?.workInstructions[index].workOperatorRegistration,
          props: { align: 'left', sx: { ...sxDefault } },
        },
        {
          children: cronoColl?.workInstructions[index].workOperatorName,
          props: { align: 'left', sx: { ...sxDefault } },
        },
      ],
    ];
  };

  const samplesSubtitles = [
    {
      color: '#14C850',
      text: 'Dentro descarte',
    },
    {
      color: '#E51E2A',
      text: 'Fora descarte',
    },
  ];
  const roundUp = (num: number) => Math.ceil(num * 100) / 100;

  return (
    <Card title="Postos de trabalho">
      <Stack spacing={4}>
        {cronoColl?.workInstructions.map((work: WorkInstruction, index) => (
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
              <TitleWorkName style={{ marginLeft: '0 !important' }}>
                Dados do operador
              </TitleWorkName>
              <Table headers={headersOperator} data={tableOperator(index)} />
              <TitleWorkName style={{ marginTop: '1rem !important', marginLeft: '0 !important' }}>
                Amostras
              </TitleWorkName>
              <Subtitles title={cardWorkstationEnum.Subtitle} subtitles={samplesSubtitles} />
              {splitArrayIntoChunks<number>(AbstractSamplesValues(work.samples)).map(
                (array, index) => (
                  <div style={{ maxWidth: array.length === 10 ? '100%' : array.length * 10 + '%' }}>
                    {/* <div style={{ minWidth: array.length === 10 ? '1400px' : array.length * 140 }}> */}
                    {/* TODO: Adicionar condicioal para 10 itens ou menos */}
                    <Table
                      minWidth={`${140 * array.length}px`}
                      headers={handleSamplesHeader(array, index)}
                      data={handleSamplesBody(array)}
                    />
                  </div>
                )
              )}

              <CardsWrapper>
                <Grid2 fontFamily="Inter" sx={{ width: '100%' }} container spacing={2}>
                  <Grid2 size={3}>
                    <Resume
                      large
                      color={propsCards(index)[0].color}
                      text={propsCards(index)[0].title}
                      value={propsCards(index)[0].value}
                    />
                  </Grid2>
                  <Grid2 size={3}>
                    <Resume
                      large
                      color={propsCards(index)[1].color}
                      text={propsCards(index)[1].title}
                      value={propsCards(index)[1].value}
                    />
                  </Grid2>
                  <Grid2 size={3}>
                    <Resume
                      large
                      color={propsCards(index)[2].color}
                      text={propsCards(index)[2].title}
                      value={propsCards(index)[2].value}
                    />
                  </Grid2>
                  <Grid2 size={3}>
                    <Resume
                      large
                      color={propsCards(index)[3].color}
                      text={propsCards(index)[3].title}
                      value={propsCards(index)[3].value}
                    />
                  </Grid2>
                  <Grid2 size={12}>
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
                  roundUp(Number(work.workAverage)).toFixed(2),
                  work.workHc,
                  work.workFrequency,
                  roundUp(Number(work.workEfficiency) * 100).toFixed(0) + '%',
                  roundUp(Number(work.workEs)),
                  work.workYield * 100 + '%',
                  roundUp(Number(work.workYs)).toFixed(2),
                  roundUp(Number(work.workNormalizedTime)).toFixed(2),
                  roundUp(Number(work.workUph)).toFixed(0),
                  dataStudy?.dataStandardTime || 0,
                  roundUp(Number(work.workStandardTime)).toFixed(2),
                ])}
              />
            </ContentWrapper>
          </Accordion>
        ))}
      </Stack>
    </Card>
  );
}

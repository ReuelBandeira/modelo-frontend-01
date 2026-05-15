import { useEffect, useMemo, useState } from 'react';

import { ComposedLineBarChart } from '@/components/Charts/ComposedLineBarChart';
import { ComposedPositiveAndNegativeBarChart } from '@/components/Charts/ComposedPositiveAndNegativeBarChart';
import { ComposedLinesChart } from '@/components/Charts/ComposedLinesChart';
import { Card } from '@/components/UI/Card';
import { StudyResponse } from '@/features/StudyValidation/components/Study/types/study';
import { GraphicsEnum } from '@/features/StudyValidation/enums/headers';
import { useTranslation } from 'react-i18next';
import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';
import { IDataCollect } from '@/interfaces/Cronoanalysis/IDataCollect';
import { StationData } from '../StationData';
import { Box } from '@mui/material';
import { ComposedPositiveAndNegativeBarChartDeviation } from '@/components/Charts/ComposedPositiveAndNegativeBarChartDeviation';
import { ComposedStackedBarChart } from '@/components/Charts/ComposedStackedBarChart';
import { useQuery } from '@tanstack/react-query';
import { GetBGO } from '@/services/Recollect/get-recollect-bgo';
import { ComposedBGOBarChart } from '@/components/Charts/ComposedBGOBarChart';
import { ComposedPositiveAndNegativeBarChartDeviationWithLine } from '@/components/Charts/ComposedPositiveAndNegativeBarChartDeviationWithLine';
import { getYamazumiByCronId, YamazumiResponse } from '@/services/Cronoanalysis/get-yamazumi';
import { YamazumiBarChart } from '@/components/Charts/ComposedYamazumiBarChart';
import { YamazumiPie } from '@/components/Charts/ComposedYamazumiPieChart';

interface StudyValidationChartsProps {
  data: StudyResponse | undefined;
  onlyFirstPart?: boolean;
  onlySecondPart?: boolean;
  onlyThirdPart?: boolean;
  accordionPreview?: boolean;
}

export function StudyValidationCharts({
  data,
  onlyFirstPart = false,
  onlySecondPart = false,
  onlyThirdPart = false,
  accordionPreview = false,
}: StudyValidationChartsProps) {
  const { t } = useTranslation();
  const [indexPost, setIndexPost] = useState<number>(
    data?.cronoanalysisRequestDto?.workInstructions.findIndex(
      (work: GetCronoanalysisContent) =>
        work.workStandardTime.toFixed(0) === data?.dataBottleneck.toFixed(0)
    ) || 0
  );

  const [dataPost, setDataPost] = useState<IDataCollect>(
    data?.cronoanalysisRequestDto?.workInstructions[indexPost] ||
      data?.cronoanalysisRequestDto?.workInstructions[0]
  );

  const { data: dataGBO }: any = useQuery({
    queryKey: ['gbo', data?.cronoanalysisRequestDto?.cronId],
    queryFn: () => GetBGO(Number(data?.cronoanalysisRequestDto?.cronId)),
    enabled: !!data?.cronoanalysisRequestDto?.cronId,
  });

  const {
    data: yamazumiData,
  }: {
    data: YamazumiResponse[] | undefined;
    isLoading: boolean;
  } = useQuery({
    queryKey: ['yamazumi', data?.cronoanalysisRequestDto?.cronId],
    queryFn: () => getYamazumiByCronId(Number(data?.cronoanalysisRequestDto?.cronId)),
    enabled: !!data?.cronoanalysisRequestDto?.cronId,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  useEffect(() => {
    if (indexPost < 0) {
      setDataPost(data?.cronoanalysisRequestDto?.workInstructions[0]);
    } else {
      setDataPost(data?.cronoanalysisRequestDto?.workInstructions[indexPost]);
    }
  }, [indexPost]);

  const dataChart = useMemo(() => {
    return data?.cronoanalysisRequestDto?.workInstructions.map((v: any, index: any) => ({
      name: v.workName,
      value: v.workStandardTime,
      nameX: index + 1,
    }));
  }, [data]);

  const dataChartAmplitude = useMemo(() => {
    return data?.listAmplitudes.map((v: any) => ({ name: v.name, value: v.uv }));
  }, [data]);

  const dataChartDesvPads = useMemo(() => {
    return data?.listDesvPads.map((v: any) => ({ name: v.name, value: v.uv }));
  }, [data]);

  const listStandardTimeWithWorkName = useMemo(() => {
    const listStandardTime = data?.listStandardTime || [];
    const workInstructions = data?.cronoanalysisRequestDto?.workInstructions || [];

    return listStandardTime.map((item: any, index: number) => ({
      ...item,
      workName: workInstructions[index]?.workName || '',
    }));
  }, [data]);

  const listInefficiency = useMemo(() => {
    return data?.listInefficiency.map((v: any) => {
      return { name: v.name, sdtime: v.sdtime, idleness: v.idleness };
    });
  }, [data]);

  const toCentiseconds = (v: string | number | undefined) => {
    if (v == null) return 0;

    if (typeof v === 'number') {
      return Math.max(0, Math.floor(v * 100));
    }

    const normalized = v.trim().replace(',', '.');
    const parts = normalized.split(':');

    if (parts.length < 2 || parts.length > 3) return 0;

    const [hPart, mPart, sPart] = parts.length === 3 ? parts : ['0', parts[0], parts[1]];

    const hours = Number(hPart);
    const minutes = Number(mPart);
    const secondsFloat = Number(sPart);

    if ([hours, minutes, secondsFloat].some((n) => Number.isNaN(n))) return 0;

    const totalSeconds = hours * 3600 + minutes * 60 + secondsFloat;
    return Math.max(0, Math.floor(totalSeconds * 100));
  };

  const buildOrderedSegments = (ops: any[]) => {
    return ops.map((op) => ({
      classification: op.classification,
      value: toCentiseconds(op.totalTime),
      typeOperation: op.typeOperation,
    }));
  };

  const chartData = yamazumiData?.map((item, index) => {
    const ops = item.barChart.avnavOperations || [];

    return {
      name: `P${String(index + 1).padStart(2, '0')}`,
      segments:
        ops.length > 0
          ? buildOrderedSegments(ops)
          : [
              {
                classification: 0,
                value: toCentiseconds(item.barChart.totalTime),
                typeOperation: 'Crono',
              },
            ],
      total: toCentiseconds(item.barChart.totalTime),
      isBottleneck: item.barChart.isBottleneck,
    };
  });

  return (
    <>
      {!accordionPreview && (
        <Card accordion={true} title={t(GraphicsEnum.Title)}>
          {/* Parte 1 */}
          {onlyFirstPart && (
            <>
              <Card
                accordion={false}
                type="gray"
                title="STD Time x Bottleneck"
                wrapperStyles={{ paddingLeft: '8px' }}
                titleStyles={{ paddingLeft: '16px', textAlign: 'center' }}
              >
                <ComposedLineBarChart
                  data={listStandardTimeWithWorkName ?? []}
                  yAxisLabel={t('dashboard.cards.amplitude.yAxis')}
                  tooltipLabel={`${t('study.dataCollect.post')} `}
                  onBarClick={(index) => setIndexPost(index)}
                />
              </Card>

              {indexPost >= 0 && (
                <Card
                  accordion={false}
                  type="gray"
                  title={`${t('study.dataCollect.post')} ${dataPost.workAcronym.padStart(
                    2,
                    '0'
                  )} - ${t('study.dataCollect.collectDetail')}`}
                  wrapperStyles={{ paddingLeft: '8px' }}
                  titleStyles={{ paddingLeft: '16px' }}
                >
                  <Box sx={{ padding: '0 1rem' }}>
                    <StationData dataPost={dataPost} />
                  </Box>
                </Card>
              )}

              <Card
                accordion={false}
                type="gray"
                title={t(GraphicsEnum.AverageSTDTime)}
                wrapperStyles={{ paddingLeft: '8px' }}
                titleStyles={{ paddingLeft: '16px', textAlign: 'center' }}
              >
                <ComposedLinesChart
                  data={dataChart ?? []}
                  yAxisLabel={t('dashboard.cards.amplitude.yAxis')}
                  tooltipLabel={`${t('study.dataCollect.post')} `}
                />
              </Card>
            </>
          )}

          {/* Parte 2 */}
          {onlySecondPart && (
            <>
              <Card
                accordion={false}
                type="gray"
                title={t('dashboard.cards.amplitude.title')}
                wrapperStyles={{ paddingLeft: '8px' }}
                titleStyles={{ paddingLeft: '16px', textAlign: 'center' }}
              >
                <ComposedPositiveAndNegativeBarChart data={dataChartAmplitude ?? []} />
              </Card>

              <Card
                accordion={false}
                type="gray"
                title={t('dashboard.cards.deviation.title')}
                wrapperStyles={{ paddingLeft: '8px' }}
                titleStyles={{ paddingLeft: '16px', textAlign: 'center' }}
              >
                <ComposedPositiveAndNegativeBarChartDeviation data={dataChartDesvPads ?? []} />
              </Card>
            </>
          )}
        </Card>
      )}

      {/* Caso esteja no preview, renderiza os gráficos com accordion false */}
      {accordionPreview && (
        <Card accordion={false} title={t(GraphicsEnum.Title)}>
          {onlyFirstPart && (
            <>
              <Card
                accordion={false}
                type="gray"
                title="STD Time x Bottleneck"
                wrapperStyles={{ paddingLeft: '8px' }}
                titleStyles={{ paddingLeft: '16px', textAlign: 'center' }}
              >
                <ComposedLineBarChart
                  data={listStandardTimeWithWorkName ?? []}
                  yAxisLabel={t('dashboard.cards.amplitude.yAxis')}
                  tooltipLabel={`${t('study.dataCollect.post')} `}
                  onBarClick={(index) => setIndexPost(index)}
                />
              </Card>

              {indexPost >= 0 && (
                <Card
                  accordion={false}
                  type="gray"
                  title={`${t('study.dataCollect.post')} ${dataPost.workAcronym.padStart(
                    2,
                    '0'
                  )} - ${t('study.dataCollect.collectDetail')}`}
                  wrapperStyles={{ paddingLeft: '8px' }}
                  titleStyles={{ paddingLeft: '16px' }}
                >
                  <Box sx={{ padding: '0 1rem' }}>
                    <StationData dataPost={dataPost} />
                  </Box>
                </Card>
              )}

              <Card
                accordion={false}
                type="gray"
                title={t(GraphicsEnum.AverageSTDTime)}
                wrapperStyles={{ paddingLeft: '8px' }}
                titleStyles={{ paddingLeft: '16px', textAlign: 'center' }}
              >
                <ComposedLinesChart
                  data={dataChart ?? []}
                  yAxisLabel={t('dashboard.cards.amplitude.yAxis')}
                  tooltipLabel={`${t('study.dataCollect.post')} `}
                />
              </Card>
            </>
          )}

          {onlySecondPart && (
            <>
              <Card
                accordion={false}
                type="gray"
                title={t('dashboard.cards.amplitude.title')}
                wrapperStyles={{ paddingLeft: '8px' }}
                titleStyles={{ paddingLeft: '16px', textAlign: 'center' }}
              >
                <ComposedPositiveAndNegativeBarChartDeviationWithLine
                  data={dataChartAmplitude ?? []}
                />
              </Card>

              <Card
                accordion={false}
                type="gray"
                title={t('dashboard.cards.deviation.title')}
                wrapperStyles={{ paddingLeft: '8px' }}
                titleStyles={{ paddingLeft: '16px', textAlign: 'center' }}
              >
                <ComposedPositiveAndNegativeBarChartDeviation data={dataChartDesvPads ?? []} />
              </Card>

              <Card
                accordion={false}
                type="gray"
                title={t('study.graphics.inefficiency.inefficiency')}
                wrapperStyles={{ paddingLeft: '8px' }}
                titleStyles={{ paddingLeft: '16px', textAlign: 'center' }}
              >
                <ComposedStackedBarChart data={listInefficiency ?? []} />
              </Card>
            </>
          )}
          {onlyThirdPart && dataGBO?.some((v: any) => v?.isAvnav === true) && (
            <>
              <Card
                accordion={false}
                type="gray"
                title={t('study.graphics.gbo.title')}
                wrapperStyles={{ paddingLeft: '8px' }}
                titleStyles={{ paddingLeft: '16px', textAlign: 'center' }}
              >
                {dataGBO && (
                  <ComposedBGOBarChart
                    data={dataGBO}
                    yAxisLabel={t('dashboard.cards.amplitude.yAxis')}
                  />
                )}
              </Card>
            </>
          )}
          {onlyThirdPart && chartData && chartData.length > 0 && (
            <Card
              accordion={false}
              type="gray"
              title={t('Yamazumi')}
              wrapperStyles={{ paddingLeft: '8px' }}
              titleStyles={{ paddingLeft: '16px', textAlign: 'center' }}
            >
              <YamazumiBarChart data={chartData} yAxisLabel={t('study.graphics.yamazumi.yAxis')} />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${yamazumiData?.length}, 1fr)`,
                  marginTop: 24,
                  paddingLeft: 60,
                  paddingRight: 16,
                }}
              >
                {yamazumiData?.map((item, index) => (
                  <div
                    key={`pie-${index}`}
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                    }}
                  >
                    <YamazumiPie data={item.pieChart} />
                  </div>
                ))}
              </div>
            </Card>
          )}
        </Card>
      )}
    </>
  );
}

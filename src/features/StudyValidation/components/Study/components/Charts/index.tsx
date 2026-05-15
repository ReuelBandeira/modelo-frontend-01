import { useEffect, useMemo, useState } from 'react';
import { ComposedLineBarChart } from '@/components/Charts/ComposedLineBarChart';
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
import { ComposedPositiveAndNegativeBarChartDeviationWithLine } from '@/components/Charts/ComposedPositiveAndNegativeBarChartDeviationWithLine';
import { ComposedStackedBarChart } from '@/components/Charts/ComposedStackedBarChart';
import { Button } from '@/components/UI';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { ActionsEnum } from '@/features/Cronoanalysis/enums/tables';
import AddIcon from '@mui/icons-material/Add';
import { GetAvnavIds } from '@/services/AvNav/get-avnav-ids';
import { AxiosError } from 'axios';
import { alert } from '@/store/alert';
import { MenuTimeIcon } from '@/assets/icons/menu-time';
import { ComposedBGOBarChart } from '@/components/Charts/ComposedBGOBarChart';
import { GetBGO } from '@/services/Recollect/get-recollect-bgo';
import { useQuery } from '@tanstack/react-query';
import { YamazumiBarChart } from '@/components/Charts/ComposedYamazumiBarChart';
import { YamazumiPie } from '@/components/Charts/ComposedYamazumiPieChart';
import { getYamazumiByCronId, YamazumiResponse } from '@/services/Cronoanalysis/get-yamazumi';

interface StudyValidationChartsProps {
  data: StudyResponse | undefined;
}

export function StudyValidationCharts({ data }: StudyValidationChartsProps) {
  const { t } = useTranslation();
  const navigate = useSafeNavigate();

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

  useEffect(() => {
    if (indexPost < 0) {
      setDataPost(data?.cronoanalysisRequestDto?.workInstructions[0]);
    } else {
      setDataPost(data?.cronoanalysisRequestDto?.workInstructions[indexPost]);
    }
  }, [indexPost]);

  const dataChart = useMemo(() => {
    return data?.cronoanalysisRequestDto?.workInstructions.map((v: any, index: any) => {
      return { name: v.workName, value: v.workStandardTime, nameX: index + 1 };
    });
  }, [data]);

  const dataChartAmplitude = useMemo(() => {
    return data?.listAmplitudes.map((v: any) => {
      return { name: v.name, value: v.uv };
    });
  }, [data]);

  const dataChartDesvPads = useMemo(() => {
    return data?.listDesvPads.map((v: any) => {
      return { name: v.name, value: v.uv };
    });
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

  function handleRedirectRecollection(cronId: number, workId: number) {
    navigate(`/cronoanalysis/recollection/create?cronId=${cronId}`, {
      state: { cronId: cronId, cronWorkstationId: workId },
    });
  }
  // MOCK
  // const yamazumiData = [
  //   {
  //     barChart: {
  //       cronId: 66,
  //       workId: 191,
  //       avnavOperations: [],
  //       isBottleneck: false,
  //       isAvnav: false,
  //       totalTime: 0.9675,
  //     },
  //     pieChart: {
  //       av: null,
  //       nav: null,
  //       waste: null,
  //     },
  //   },
  //   {
  //     barChart: {
  //       cronId: 66,
  //       workId: 192,
  //       avnavOperations: [
  //         {
  //           id: 108,
  //           typeOperation: 'AA',
  //           classification: 3,
  //           workArea: 5,
  //           totalTime: 1,
  //         },
  //         {
  //           id: 109,
  //           typeOperation: 'DD',
  //           classification: 3,
  //           workArea: 4,
  //           totalTime: 2,
  //         },
  //         {
  //           id: 110,
  //           typeOperation: 'FF',
  //           classification: 2,
  //           workArea: 3,
  //           totalTime: 1,
  //         },
  //         {
  //           id: 111,
  //           typeOperation: 'EE',
  //           classification: 1,
  //           workArea: 1,
  //           totalTime: 2,
  //         },
  //         {
  //           id: 112,
  //           typeOperation: 'TEST',
  //           classification: 2,
  //           workArea: 3,
  //           totalTime: 2,
  //         },
  //       ],
  //       isBottleneck: false,
  //       isAvnav: true,
  //       totalTime: 7,
  //     },
  //     pieChart: {
  //       av: 28.571428,
  //       nav: 10.285714,
  //       waste: 57.142857,
  //     },
  //   },
  //   {
  //     barChart: {
  //       cronId: 66,
  //       workId: 193,
  //       avnavOperations: [
  //         {
  //           id: 105,
  //           typeOperation:
  //             'TEste de opreeração, para tooltip de barra, onde ... e... para... e... teste...',
  //           classification: 1,
  //           workArea: 1,
  //           totalTime: 1,
  //         },
  //         {
  //           id: 106,
  //           typeOperation: 'B',
  //           classification: 2,
  //           workArea: 3,
  //           totalTime: 1,
  //         },
  //         {
  //           id: 107,
  //           typeOperation: 'C',
  //           classification: 3,
  //           workArea: 4,
  //           totalTime: 7,
  //         },
  //       ],
  //       isBottleneck: true,
  //       isAvnav: true,
  //       totalTime: 9,
  //     },
  //     pieChart: {
  //       av: 12.5,
  //       nav: 12.5,
  //       waste: 75,
  //     },
  //   },
  //   {
  //     barChart: {
  //       cronId: 66,
  //       workId: 194,
  //       avnavOperations: [],
  //       isBottleneck: false,
  //       isAvnav: false,
  //       totalTime: 3.375,
  //     },
  //     pieChart: {
  //       av: null,
  //       nav: null,
  //       waste: null,
  //     },
  //   },
  // ];

  const toCentiseconds = (v: string | number | undefined) => {
    if (v == null) return 0;
    if (typeof v === 'number') return Math.max(0, Math.floor(v * 100));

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
    data && (
      <Card title={t(GraphicsEnum.Title)}>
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
            onBarClick={(index) => {
              setIndexPost(index);
            }}
          />
        </Card>
        {indexPost >= 0 && (
          <Card
            accordion={false}
            type="gray"
            title={
              !!data.cronoanalysisRequestDto && data.cronoanalysisRequestDto?.cronStatus === 3 ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>
                    {`${t('study.dataCollect.post')} ${dataPost.workAcronym.padStart(2, '0')} - ${t('study.dataCollect.collectDetail')}`}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <Button
                      startIcon={<MenuTimeIcon />}
                      buttonType="simple"
                      variant="contained"
                      onClick={() =>
                        handleRedirectRecollection(
                          data.cronoanalysisRequestDto!.cronId,
                          dataPost.workId
                        )
                      }
                    >
                      {t('temp.button.new')}
                    </Button>
                    <Button
                      buttonType="simple"
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={() =>
                        handleAlert(data.cronoanalysisRequestDto!.cronId, dataPost.workId)
                      }
                    >
                      {t(ActionsEnum.AvNav)}
                    </Button>
                  </div>
                </div>
              ) : (
                `${t('study.dataCollect.post')} ${dataPost.workAcronym.padStart(2, '0')} - ${t('study.dataCollect.collectDetail')}`
                // JSON.stringify(data)
              )
            }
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
        <Card
          accordion={false}
          type="gray"
          title={t('dashboard.cards.amplitude.title')}
          wrapperStyles={{ paddingLeft: '8px' }}
          titleStyles={{ paddingLeft: '16px', textAlign: 'center' }}
        >
          <ComposedPositiveAndNegativeBarChartDeviationWithLine data={dataChartAmplitude ?? []} />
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
        {dataGBO?.some((v: any) => v?.isAvnav === true) && (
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
        )}
        {chartData && chartData.length > 0 && (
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
    )
  );
}

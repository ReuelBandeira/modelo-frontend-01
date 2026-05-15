import { ComposedLineBarChart } from '@/components/Charts/ComposedLineBarChart';
import { Card } from '@/components/UI/Card';
import { StudyResponse } from '@/features/StudyValidation/components/Study/types/study';
import { GraphicsEnum } from '@/features/StudyValidation/enums/headers';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

type ChartAnalysisAvNavProps = {
  data: StudyResponse | undefined;
};

export const ChartAnalysisAvNav = ({ data }: ChartAnalysisAvNavProps) => {
  const { t } = useTranslation();

  const listStandardTimeWithWorkName = useMemo(() => {
    const listStandardTime = data?.listStandardTime || [];
    const workInstructions = data?.cronoanalysisRequestDto?.workInstructions || [];

    return listStandardTime.map((item: any, index: number) => ({
      ...item,
      workName: workInstructions[index]?.workName || '',
    }));
  }, [data]);
  return (
    data && (
      <Card accordion={false} title={t(GraphicsEnum.Title)}>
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
            onBarClick={() => null}
          />
        </Card>
      </Card>
    )
  );
};

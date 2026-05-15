import { Card } from '@/components/UI/Card';
import { SimpleCard } from '@/components/UI/SimpleCard';
import { StudyResponse } from '@/features/StudyValidation/components/Study/types/study';
import { GraphicsEnum } from '@/features/StudyValidation/enums/headers';
import { useTranslation } from 'react-i18next';

interface StudyValidationTimeHcProps {
  data: StudyResponse | undefined;
}

export function StudyValidationTimeHc({ data }: StudyValidationTimeHcProps) {
  const { t } = useTranslation();
  const cards = [
    // {
    //   title: `${t(GraphicsEnum.Average)}`,
    //   value: data?.mediaTime
    //     ? `${
    //         data.mediaTime.toFixed(2).toString().padStart(2, '0')
    //         // .split('.')
    //         // .map((data) => data.padStart(2, '0'))
    //         // .join(':')
    //       }`
    //     : '',
    //   bgColor: '#5000BE',
    //   color: '#F4F4F4',
    // },
    {
      title: `${t(GraphicsEnum.PostQuantity)}`,
      value: data?.amountWorkstation
        ? `${data?.amountWorkstation.toString().padStart(2, '0')}`
        : '',
      bgColor: '#FDB014',
      color: '#1F1F1F',
    },
    {
      title: `${t(GraphicsEnum.Totals)}`,
      value: data?.totalTime
        ? `${
            data.totalTime.toFixed(2).toString().padStart(2, '0')
            // .split('.')
            // .map((data) => data.padStart(2, '0'))
            // .join(':')
          }`
        : '',
      bgColor: '#0BC549',
      color: '#FFFFFF',
    },
  ];

  return (
    <Card title={t(GraphicsEnum.Time)}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        {cards.map((c, index) => (
          <SimpleCard key={index} title={c.title} value={c.value} bgColor={c.bgColor} color={c.color} />
        ))}
      </div>
    </Card>
  );
}

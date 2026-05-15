import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from 'recharts';
import { DispersalData } from '../../Study/types/study';
import { useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
interface DispersionChartProps {
  data: DispersalData;
  media: number;
}

const CardTitle = styled.h2`
  font-family: 'Inter', sans-serif;
  font-size: 1.25rem !important;
  font-weight: 700;
  width: 100%;
  text-align: center;

  color: ${({ theme }) => theme.palette.card?.font};

  ${({ theme }) => theme.breakpoints.up('lg')} {
    font-size: 1rem !important;
  }

  ${({ theme }) => theme.breakpoints.up('xl')} {
    font-size: 1.25rem !important;
  }
`;

export const DispersionChart = ({ data, media }: DispersionChartProps) => {
  const { t } = useTranslation();
  const theme = useTheme();

  const chartData = data.sample.map((item, index) => ({
    ...item,
    name: String(index + 1).padStart(2, '0'),
  }));

  const customLegendPayload = [
    {
      value: t('common.sidebar.cronoAnalysis.samples'),
      type: 'line' as const,
      color: theme.palette.primary[500],
      id: t('dashboard.cards.amplitude.average'),
    },
    {
      value: t('dashboard.cards.amplitude.average'),
      type: 'line' as const,
      color: theme.palette.success[500],
      id: t('dashboard.cards.amplitude.average'),
    },
    {
      value: 'LSC',
      type: 'line' as const,
      color: theme.palette.error[900],
      id: t('dashboard.cards.amplitude.average'),
    },
    {
      value: 'LIC',
      type: 'line' as const,
      color: theme.palette.error[900],
      id: t('dashboard.cards.amplitude.average'),
    },
  ];

  const CustomLegend = (props: any) => {
    const { payload } = props;
    return (
      <div style={{ marginBottom: '25px' }}>
        <ul
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '16px',
            listStyle: 'none',
            margin: 0,
            padding: 0,
            fontFamily: 'Inter, sans-serif',
            fontSize: '.75rem',
            fontWeight: 400,
          }}
        >
          {payload.map((entry: any) => (
            <li key={entry.id} style={{ display: 'flex', alignItems: 'center' }}>
              {entry.id === t('dashboard.cards.amplitude.limit') ? (
                <div
                  style={{
                    width: 10,
                    height: 10,
                    border: `2px dotted ${entry.color}`,
                    borderRadius: '50%',
                    marginRight: 6,
                  }}
                />
              ) : entry.type === 'line' ? (
                <div
                  style={{
                    width: 10,
                    height: 10,
                    border: `2px dotted ${entry.color}`,
                    backgroundColor: entry.color,
                    borderRadius: '50%',
                    marginRight: 6,
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 10,
                    height: 10,
                    backgroundColor: entry.color,
                    marginRight: 6,
                  }}
                />
              )}
              {entry.value}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            backgroundColor: '#fff',
            border: '1px solid #ccc',
            padding: '8px',
            borderRadius: '4px',
            fontSize: '1rem',
            fontFamily: 'Inter, sans-serif',
            color: '#000',
          }}
        >
          <div>{`${t('collect.cards.workstation.sample')} ` + label}</div>
          <div style={{ color: '#114FB5' }}>{payload[0].value.toFixed(2)}</div>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <CardTitle>{t('study.graphics.dispersion')}</CardTitle>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tick={{ dy: 10 }}
            fontSize={'1rem'}
            fontFamily="'Inter', sans-serif"
            label={0}
            // interval="preserveStartEnd"
            // tickMargin={10}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            domain={['dataMin - 2', 'dataMax + 2']}
            tickFormatter={(value) => value.toFixed(2)}
            tick={{ dx: -10 }}
            fontSize={'0.875rem'}
            fontFamily="'Inter', sans-serif"
            fontWeight={400}
          />
          <Tooltip content={<CustomTooltip />} />

          <Legend
            verticalAlign="top"
            align="right"
            content={<CustomLegend />}
            payload={customLegendPayload}
          />

          <ReferenceLine y={0} strokeWidth={2} />

          <ReferenceLine y={media + 1.5} stroke={theme.palette.error[900]} strokeWidth={2} />
          <ReferenceLine y={media} stroke={theme.palette.success[500]} strokeWidth={2} />
          <ReferenceLine y={media - 1.5} stroke={theme.palette.error[900]} strokeWidth={2} />

          <Line
            type="monotone"
            dataKey="sample"
            stroke="none"
            dot={({ cx, cy }) => (
              <circle cx={cx} cy={cy} r={5} fill={theme.palette.initial?.breadcrumbActive} />
            )}
          />
        </LineChart>
      </ResponsiveContainer>
    </>
  );
};

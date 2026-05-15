import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';

interface Props {
  data: { name: string; idleness: number; sdtime: number }[];
  maxWidth?: string;
  height?: string;
}

export function ComposedStackedBarChart({ data, maxWidth, height = '400px' }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const axisColor = theme.palette.graphs.font;

  const maxTotal = Math.max(...data.map((d) => d.idleness + d.sdtime));

  const customLegendPayload = [
    {
      value: 'Standard time',
      type: 'rect' as const,
      color: '#114FB5',
      id: 'sdtime',
    },
    {
      value: t('study.graphics.inefficiency.idleness'),
      type: 'rect' as const,
      color: theme.palette.moduleIcons.iconControl,
      id: 'idleness',
    },
    {
      value: 'Bottleneck',
      type: 'line' as const,
      color: '#f44336',
      id: 'bottleneck',
    },
  ];

  const CustomLegend = ({ payload }: any) => (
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
            <div
              style={{
                width: 10,
                height: 10,
                backgroundColor: entry.color,
                borderRadius: '50%',
                marginRight: 6,
              }}
            />
            {entry.value}
          </li>
        ))}
      </ul>
    </div>
  );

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
          <div>{label}</div>
          {payload.map((entry: any, index: number) => (
            <div key={index} style={{ color: entry.color }}>
              {`${entry.name}: ${(entry.value).toFixed(2)}`}
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div
      style={{
        width: '100%',
        maxWidth: maxWidth,
        height: height,
        position: 'relative',
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            tick={{ dy: 10, dx: -5 }}
            fontSize={'1rem'}
            fontFamily="'Inter', sans-serif"
            fontWeight={400}
            tickLine={false}
            axisLine={{ stroke: 'transparent' }}
            style={{ fill: axisColor }}
          />
          <YAxis
            label={{
              value: t('dashboard.cards.amplitude.yAxis'),
              angle: 0,
              position: 'top',
              offset: 35,
              style: {
                fill: axisColor,
                fontSize: '.75rem',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
              },
            }}
            axisLine={false}
            domain={[0, Math.ceil(maxTotal)]}
            tick={{ dy: 5 }}
            fontSize={'.75rem'}
            fontFamily="'Inter', sans-serif"
            fontWeight={400}
            tickLine={false}
            style={{ fill: axisColor }}
          />
          <Tooltip content={<CustomTooltip />} cursor={false}/>
          <Legend
            verticalAlign="top"
            align="right"
            content={<CustomLegend />}
            payload={customLegendPayload}
          />
          <ReferenceLine y={maxTotal} stroke="#f44336" strokeWidth={2}/>
          <Bar
            dataKey="idleness"
            stackId="a"
            fill={theme.palette.moduleIcons.iconControl}
            radius={[0, 0, 8, 8]}
            barSize={100}
            name={t('study.graphics.inefficiency.idleness')}
          />
          <Bar
            dataKey="sdtime"
            stackId="a"
            fill="#114FB5"
            radius={[8, 8, 0, 0]}
            barSize={100}
            name="Standard time"
            activeBar={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

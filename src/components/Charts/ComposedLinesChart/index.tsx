import { useTheme } from '@mui/material';
import { useMemo } from 'react';
import {
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTranslation } from 'react-i18next';

export interface ComposedLinesChartProps {
  data: {
    name: number | string;
    nameX: number | string;
    value: number;
  }[];
  maxWidth?: string;
  height?: string;
  yAxisLabel?: string;
  tooltipLabel?: string;
}

function CustomizedLegend(props: any) {
  const { payload } = props;
  
  const theme = useTheme();

  const extendedPayload = [
    ...payload,
    {
      value: 'Bottleneck',
      color: theme.palette.error[900],
      type: 'line',
    },
  ];

  return (
    <div style={{ position: 'absolute', top: 0, right: 0, display: 'flex', gap: '1rem' }}>
      {extendedPayload.map((entry: any, index: number) => (
        <div
          key={`legend-${index}`}
          style={{ display: 'flex', gap: '.25rem', alignItems: 'center' }}
        >
          <div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: entry.color,
            }}
          />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '.75rem',
              color: '#5D5D5D',
            }}
          >
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export function ComposedLinesChart({
  data,
  maxWidth,
  height = '400px',
  yAxisLabel,
  tooltipLabel,
}: ComposedLinesChartProps) {  
  const { t } = useTranslation();
  const maxValue = useMemo(() => Math.max(...data.map((item) => item.value)), [data]);
  const average = useMemo(() => {
    return data.reduce((a, b) => a + b.value, 0) / data.filter((d) => d.value !== 0).length;
  }, []);

  const theme = useTheme();

  const lineData = useMemo(() => {
    const result = data.map((d) => ({ ...d, value: average }));
    result.push({ name: '', value: 0, nameX: '' });
    return result;
  }, [data]);

  function generateTicks(max: number, step = 2) {
    const ticks = [];
    for (let i = 0; i <= max; i += step) ticks.push(i.toFixed(2));

    return ticks;
  }

  const yMax = useMemo(() => Math.ceil(maxValue / 2) * 2, [maxValue]);
  const ticks = useMemo(() => generateTicks(yMax), [yMax]);

  const CustomTooltip = (props: any) => {
    if (props.active && props.payload && props.payload.length) {
      // const StdTime = data.find((item) => item.name === props.label);
      // const AverageSTDTime = lineData.find((item) => item.name === props.label);      

      const StdTime = data.find((item) => item.nameX === props.payload[0].payload.nameX);
      const AverageSTDTime = lineData.find((item) => item.nameX === props.label);     

      return (
        <div
          style={{
            backgroundColor: 'white',
            padding: '8px 12px',
            border: '1px solid #ccc',
            borderRadius: '4px',
          }}
        >
          {StdTime && (
            <p
              style={{
                margin: '0 0 4px',
                color: '#333',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
              }}
            >
              {tooltipLabel}
              {StdTime?.name}
            </p>
          )}
          {StdTime && (
            <p
              style={{
                margin: '2px 0',
                color: '#2563EB',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
              }}
            >
              STD Time: {StdTime.value.toFixed(2)}
            </p>
          )}
          {AverageSTDTime && (
            <p
              style={{
                margin: '2px 0',
                color: '#22C55E',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
              }}
            >
              Média STD Time: {AverageSTDTime.value.toFixed(2)}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ width: '100%', maxWidth: maxWidth, height: height, position: 'relative' }}>
      {yAxisLabel && (
        <div
          style={{
            position: 'absolute',
            top: 5,
            left: 16,
            fontFamily: "'Inter', sans-serif",
            fontSize: '.75rem',
            color: theme.palette.modal?.font,
            fontWeight: 400,
          }}
        >
          {yAxisLabel}
        </div>
      )}
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
          <CartesianGrid strokeWidth={1} strokeDasharray="4 4" vertical={false} stroke="#E5E6EB" />
          <XAxis
            dataKey="nameX" // Mantém o eixo X ligado ao nome original para o tooltip funcionar
            // tickFormatter={(name) => {
            //   const item = data.find((d) => d.name === name);
            //   return item?.nameX ?? name;
            // }}
            label={{
              value: t('dashboard.cards.amplitude.xAxis'),
              position: 'insideBottomRight',
              dx: 10,
              style: {
                fontSize: '0.75rem',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
              },
            }}
            tickFormatter={(name, index) => {
              const position = data.find((d) => d.nameX === name);
              const nameX = position?.nameX ?? name;
              const prefix = index <= 9 ? `P0` : `P`;

              return `${prefix}${nameX}` === 'P0' || `${prefix}${nameX}` === 'P' ? '' : `${prefix}${nameX}`;
            }}
            axisLine={{ stroke: '#C9CDD4' }}
            tick={{ dy: 10, dx: -5 }}
            fontSize={'1rem'}
            fontFamily="'Inter', sans-serif"
            fontWeight={400}
            tickLine={false}
          />
          <YAxis
            domain={[0, yMax]}
            axisLine={{ stroke: 'transparent' }}
            tick={{ dx: -10 }}
            fontSize={'.75rem'}
            fontFamily="'Inter', sans-serif"
            fontWeight={400}
            tickLine={false}
            ticks={ticks}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomizedLegend />} verticalAlign="top" height={36} />
          <ReferenceLine
            y={maxValue}
            strokeWidth={2}
            stroke={theme.palette.error[900]}
            label={{
              value: '',
              position: 'top',
              fill: theme.palette.error[900],
              fontSize: '0.75rem',
              fontFamily: "'Inter', sans-serif",
            }}
          />
          <Line
            type="linear"
            name="STD Time"
            dataKey="value"
            stroke={theme.palette.graphs.lines}
            strokeWidth={2}
            dot={false}
          />
          <Line
            data={lineData}
            type="linear"
            dataKey="value"
            name="Média STD Time"
            stroke={theme.palette.graphs.linesTwo}
            strokeWidth={2}
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

import { useTheme } from '@mui/material';
import { useMemo, useState } from 'react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTranslation } from 'react-i18next';

export interface ComposedLineBarChartProps {
  data: {
    workName: number | string;
    name: string;
    uv: number;
    amp: number;
  }[];
  maxWidth?: string;
  height?: string;
  yAxisLabel?: string;
  tooltipLabel?: string;
  onBarClick?: (index: number) => void;
}

function CustomizedLegend(props: any) {
  const theme = useTheme();
  const { t } = useTranslation();
  const { payload } = props;

  const customPayload = [
    ...payload,
    {
      value: 'Bottleneck',
      type: 'circle',
      color: theme.palette.error[900],
    },
    {
      value: t('dashboard.cards.amplitude.outofRange'),
      type: 'circle',
      color: theme.palette.moduleIcons.iconEquipamentos
    },
  ];

 
  return (
    <div style={{ position: 'absolute', top: 0, right: 0, display: 'flex', gap: '1rem' }}>
      {customPayload.map((entry: any, index: number) => (
        <div
          key={`legend-${index}`}
          style={{ display: 'flex', gap: '.25rem', alignItems: 'center' }}
        >
          <div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: entry.type === 'line' ? '0' : '50%',
              backgroundColor: entry.type === 'line' ? 'transparent' : entry.color,
              border: entry.type === 'line' ? `2px solid ${entry.color}` : undefined,
              marginBottom: entry.type === 'line' ? '1px' : '0',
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

export function ComposedLineBarChart({
  data,
  maxWidth,
  height = '400px',
  yAxisLabel,
  tooltipLabel,
  onBarClick,
}: ComposedLineBarChartProps) {
  const { t } = useTranslation();
  const maxValue = useMemo(() => Math.max(...data.map((item) => item.uv)), [data]);
  const theme = useTheme();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);



const barData = useMemo(() => {
  return data.map((item, index) => ({
    ...item,
    fill:
      item.uv === maxValue
        ? theme.palette.error[900]
        : item.amp > 3
          ? '#FF8200'
          : index === selectedIndex
            ? theme.palette.graphs.barDarkHover
            : '#0050DC',
  }));
}, [data, maxValue, selectedIndex, theme]);

  const lineData = useMemo(() => {
    if (data.length === 0) return [];

    return [
      { name: 'start', workName: data[0].workName, uv: maxValue },
      { name: 'end', workName: data[data.length - 1].workName, uv: maxValue },
    ];
  }, [data, maxValue]);

  function generateTicks(max: number, step = 2) {
    const ticks = [];
    for (let i = 0; i <= max; i += step) ticks.push(i.toFixed(2));

    return ticks;
  }

  const yMax = useMemo(() => Math.ceil(maxValue / 2) * 2, [maxValue]);
  const ticks = useMemo(() => generateTicks(yMax), [yMax]);

  const CustomTooltip = (props: any) => {
    if (props.active && props.payload && props.payload.length) {
      const StdTime = data.find((item) => item.name === props.payload[0].payload.name);
      // console.log(props.payload[0].payload.name);
      // const StdTime = data[index];
      const Bottleneck = lineData.find((item) => item.workName === props.label);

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
              {StdTime?.workName}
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
              STD Time: {StdTime.uv.toFixed(2)}
            </p>
          )}
          {Bottleneck && (
            <p
              style={{
                margin: '2px 0',
                color: theme.palette.error[900],
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
              }}
            >
              Bottleneck: {Bottleneck.uv.toFixed(2)}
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
        <ComposedChart
          onClick={(e: any) => {
            if (
              e &&
              e.activeTooltipIndex !== undefined &&
              onBarClick &&
              data.length !== e.activeTooltipIndex
            ) {
              setSelectedIndex(e.activeTooltipIndex);
              onBarClick(e.activeTooltipIndex);
            }
          }}
          data={barData}
        >
          <CartesianGrid strokeWidth={1} strokeDasharray="4 4" vertical={false} stroke="#E5E6EB" />
          <XAxis
            dataKey="workName"
            label={{
              value: t('dashboard.cards.amplitude.xAxis'),
              position: 'insideBottomRight',
              style: {
                fontSize: '0.75rem',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
              },
            }}
            tickFormatter={(_, index) => {
              console.log(barData[index]);
              // const item = barData.find((d) => d.workName === workName);
              // return item?.name || workName;
              return barData[index]?.name.toString() || '';
            }}
            axisLine={{ stroke: '#C9CDD4' }}
            tick={{ dy: 10 }}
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
          <Bar dataKey="uv" fill="#0050DC" name="STD Time" barSize={112} radius={[8, 8, 8, 8]} />
          <ReferenceLine
            y={maxValue}
            stroke={theme.palette.error[900]}
            strokeWidth={2}
            label={{
              value: '',
              position: 'top',
              fill: theme.palette.error[900],
              fontSize: '0.75rem',
              fontFamily: "'Inter', sans-serif",
            }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

import { useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceLine,
  LabelList,
  Legend,
  Cell,
} from 'recharts';

interface RawData {
  workId: number;
  isAvnav: boolean | null;
  workName: string;
  percentage1: number;
  workCronTime1: string | number;
  percentage2: number;
  workCronTime2: string | number;
  isBottleneck: boolean;
}

interface Props {
  data: RawData[];
  yAxisLabel?: string;
  height?: number;
  maxWidth?: string;
}

const toCentiseconds = (v: string | number | undefined) => {
  if (v == null) return 0;
  if (typeof v === 'number') return Math.max(0, Math.round(v * 100));

  const normalized = v.trim().replace(',', '.');

  // Numeric string without ":" can come as "19.62" (seconds) or "000000023" (centiseconds)
  if (!normalized.includes(':')) {
    const numericValue = Number(normalized);
    if (Number.isNaN(numericValue)) return 0;

    if (normalized.includes('.')) {
      return Math.max(0, Math.round(numericValue * 100));
    }

    return Math.max(0, Math.floor(numericValue));
  }

  const parts = normalized.split(':');

  if (parts.length < 2 || parts.length > 3) return 0;

  const [hPart, mPart, sPart] =
    parts.length === 3 ? parts : ['0', parts[0], parts[1]];

  const hours = Number(hPart);
  const minutes = Number(mPart);
  const secondsFloat = Number(sPart);

  if ([hours, minutes, secondsFloat].some((n) => Number.isNaN(n))) return 0;

  const totalSeconds = hours * 3600 + minutes * 60 + secondsFloat;
  return Math.max(0, Math.round(totalSeconds * 100));
};

const formatCentisecondsToSSCC = (totalCentiseconds: number) => {
  const safeCentiseconds = Math.max(0, Math.round(totalCentiseconds));
  const totalSeconds = Math.floor(safeCentiseconds / 100);
  const centiseconds = safeCentiseconds % 100;
  const pad = (num: number, size = 2) => String(num).padStart(size, '0');
  return `${pad(totalSeconds)},${pad(centiseconds)}`;
};

const formatHHMMSSMillisecondsToSSCC = (time: string): string =>
  formatCentisecondsToSSCC(toCentiseconds(time));

export function ComposedBGOBarChart({ data, height = 360, yAxisLabel, maxWidth }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();

  const labelColor = theme.palette.mode === 'dark' ? '#000000c3' : '#fff';

  const bottleneckItem = data?.find((d) => d.isBottleneck);
  const bottleneck = toCentiseconds(bottleneckItem?.workCronTime1);
  const yAxisMax = bottleneck > 0 ? bottleneck : 1;

  const MIN_PERCENT_FOR_INSIDE = 14;
  const renderInsideLabel = (color: string) => (props: any) => {
    const { x, y, width, height, value } = props;

    const centerY = y + height / 2;

    // if (!value || height < 26) return null;

    const [percent, time] = value.split('|');
    const percentNumber = parseFloat(percent.replace('%', '').trim());

    if (percentNumber < MIN_PERCENT_FOR_INSIDE) {
      const labelX = x + width + 10;
      const labelY = centerY;
      return (
        <g>
          <line
            x1={x + width}
            y1={centerY}
            x2={labelX - 4}
            y2={labelY}
            stroke={color}
            strokeWidth={1.5}
          />
          <text
            x={labelX}
            y={labelY}
            textAnchor="start"
            dominantBaseline="middle"
            fill={theme.palette.graphs.font}
            fontSize={12}
          >
            <tspan x={labelX} dy={-6}>
              {percent}
            </tspan>
            <tspan x={labelX} dy={14}>
              {time}
            </tspan>
          </text>
        </g>
      );
    } else {
      return (
        <text
          x={x + width / 2}
          y={y + height / 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#fff"
          fontSize={12}
          fontWeight={600}
          pointerEvents="none"
        >
          <tspan x={x + width / 2} dy={-6}>
            {percent}
          </tspan>
          <tspan x={x + width / 2} dy={14}>
            {time}
          </tspan>
        </text>
      );
    }
  };

  const renderInsideLabel2 = (color: string) => (props: any) => {
    const { x, y, width, height, value } = props;

    if (!value || height < 26) return null;

    const [percent, time] = value.split('|');

    return (
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={color}
        fontSize={12}
        fontWeight={600}
        pointerEvents="none"
      >
        <tspan x={x + width / 2} dy={-6}>
          {percent}
        </tspan>
        <tspan x={x + width / 2} dy={14}>
          {time}
        </tspan>
      </text>
    );
  };

  const chartData = data?.map((item) => {
    const t1 = toCentiseconds(item.workCronTime1);
    const t2 = toCentiseconds(item.workCronTime2);
    const total = t1 + t2 || 1;

    const factor = yAxisMax / total;
    const part1TimeLabel =
      typeof item.workCronTime1 === 'string'
        ? formatHHMMSSMillisecondsToSSCC(item.workCronTime1)
        : formatCentisecondsToSSCC(t1);
    const part2TimeLabel =
      typeof item.workCronTime2 === 'string'
        ? formatHHMMSSMillisecondsToSSCC(item.workCronTime2)
        : formatCentisecondsToSSCC(t2);

    return {
      workName: item.workName,

      part1: t1 * factor,
      part2: t2 * factor,

      part1Label: `${item.percentage1.toFixed(2).replace('.', ',')}%|${part1TimeLabel}`,
      part2Label: `${item.percentage2.toFixed(2).replace('.', ',')}%|${part2TimeLabel}`,

      part1Color: item.isAvnav ? '#1F4BA5' : '#5D5D5D',
    };
  });

  const customLegendPayload = [
    { value: t('study.graphics.gbo.idleness'), color: theme.palette.moduleIcons.iconControl },
    { value: t('study.graphics.gbo.avnav'), color: '#1F4BA5' },
    { value: t('study.graphics.gbo.crono'), color: '#5D5D5D' },
    { value: 'Bottleneck', color: theme.palette.error[900] },
  ];

  const CustomLegend = ({ payload }: any) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        marginBottom: '1rem',
        justifyContent: 'flex-end',
      }}
    >
      {payload.map((entry: any) => {
        const isBottleneck = entry.value === 'Bottleneck';

        return (
          <div
            key={entry.value}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.75rem',
              color: '#5D5D5D',
              whiteSpace: 'nowrap',
            }}
          >
            {isBottleneck ? (
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  border: `2px dashed ${entry.color}`,
                  display: 'inline-block',
                }}
              />
            ) : (
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: entry.color,
                  display: 'inline-block',
                }}
              />
            )}
            <span>{entry.value}</span>
          </div>
        );
      })}
    </div>
  );

  const BarPart1WithRoundedBottom = (props: any) => {
    const { x, y, width, height, fill, payload } = props;
    const radius = 10;

    const hasPart2 = payload?.part2 && payload.part2 > 0;

    return (
      <g>
        <path
          d={`
            M ${x} ${y}
            L ${x + width} ${y}
            L ${x + width} ${y + height - radius}
            Q ${x + width} ${y + height} ${x + width - radius} ${y + height}
            L ${x + radius} ${y + height}
            Q ${x} ${y + height} ${x} ${y + height - radius}
            Z
          `}
          fill={fill}
        />

        {hasPart2 && <line x1={x} x2={x + width} y1={y} y2={y} stroke="#FFFFFF" strokeWidth={2} />}
      </g>
    );
  };

  return (
    <div style={{ width: '100%', maxWidth, height, position: 'relative' }}>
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

      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={chartData} margin={{ top: 30, right: 16, left: 16, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis
            dataKey="workName"
            label={{
              value: t('dashboard.cards.amplitude.xAxis'),
              position: 'insideBottomRight',
              style: {
                fontSize: '0.75rem',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
                fill: theme.palette.graphs.font,
              },
            }}
            dy={8}
            axisLine={false}
            tickLine={false}
            style={{ fill: theme.palette.graphs.font }}
          />

          <YAxis
            domain={[0, yAxisMax]}
            tickFormatter={formatCentisecondsToSSCC}
            fontSize={'.75rem'}
            tickLine={false}
            axisLine={false}
            style={{ fill: theme.palette.graphs.font }}
          />

          <Legend
            verticalAlign="top"
            content={<CustomLegend />}
            payload={customLegendPayload}
            height={36}
          />

          <ReferenceLine y={bottleneck} stroke={theme.palette.error[900]} strokeDasharray="6 4" />

          <Bar
            dataKey="part1"
            stackId="a"
            barSize={100}
            radius={[0, 0, 10, 10]}
            shape={<BarPart1WithRoundedBottom />}
          >
            {chartData?.map((entry, index) => (
              <>
                <Cell key={index} fill={entry.part1Color} />
                <LabelList dataKey="part1Label" content={renderInsideLabel(entry.part1Color)} />
              </>
            ))}
          </Bar>

          <Bar
            dataKey="part2"
            stackId="a"
            fill={theme.palette.moduleIcons.iconControl}
            barSize={100}
            radius={[10, 10, 0, 0]}
          >
            <LabelList dataKey="part2Label" content={renderInsideLabel2(labelColor)} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

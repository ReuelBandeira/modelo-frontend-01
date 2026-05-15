import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  ReferenceLine,
  Tooltip,
  Legend,
  Cell,
  CartesianGrid,
} from 'recharts';
import { useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';

interface YamazumiSegment {
  classification: number;
  value: number | string;
  typeOperation?: string;
}

interface YamazumiData {
  name: string;
  segments: YamazumiSegment[];
  total: number | string;
  isBottleneck: boolean;
}

interface Props {
  data: YamazumiData[];
  yAxisLabel?: string;
  height?: number;
  maxWidth?: string;
}

const toCentiseconds = (v: string | number | undefined) => {
  if (v == null) return 0;

  if (typeof v === 'number') {
    return Math.max(0, Math.floor(v));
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

const formatCentisecondsToSSCC = (totalCentiseconds: number) => {
  const totalSeconds = Math.floor(totalCentiseconds / 100);
  const centiseconds = totalCentiseconds % 100;

  const pad = (num: number, size = 2) => String(num).padStart(size, '0');

  return `${pad(totalSeconds)},${pad(centiseconds)}`;
};

const getClassificationColor = (classification?: number) => {
  switch (classification) {
    case 1:
      return '#146B2E'; // verde
    case 2:
      return '#F2C761'; // amarelo
    case 3:
      return '#F0162A'; // vermelho
    default:
      return '#5A5A5A'; // crono
  }
};

const isTopOfStack = (payload: YamazumiData, index: number) => {
  return !payload.segments?.slice(index + 1).some((s) => toCentiseconds(s?.value) > 0);
};

const isBottomOfStack = (payload: YamazumiData, index: number) => {
  return !payload.segments?.slice(0, index).some((s) => toCentiseconds(s?.value) > 0);
};

const RoundedSegment = (props: any) => {
  const { x, y, width, height, fill, isTop, isBottom, showDivider } = props;

  const radius = 10;

  if (!height || height <= 0) return null;

  if (height < radius * 2) {
    // Se for único segmento → arredonda mesmo sendo pequeno
    if (isTop && isBottom) {
      return <rect x={x} y={y} width={width} height={height} rx={radius} ry={radius} fill={fill} />;
    }

    return (
      <g>
        <rect x={x} y={y} width={width} height={height} fill={fill} />
        {showDivider && (
          <line
            x1={x + 2}
            x2={x + width - 2}
            y1={y + height}
            y2={y + height}
            stroke="#FFFFFF"
            strokeWidth={2}
            strokeLinecap="round"
          />
        )}
      </g>
    );
  }

  return (
    <g>
      {isTop && isBottom && (
        <rect x={x} y={y} width={width} height={height} rx={radius} ry={radius} fill={fill} />
      )}

      {isTop && !isBottom && (
        <path
          d={`
            M ${x} ${y + radius}
            Q ${x} ${y} ${x + radius} ${y}
            L ${x + width - radius} ${y}
            Q ${x + width} ${y} ${x + width} ${y + radius}
            L ${x + width} ${y + height}
            L ${x} ${y + height}
            Z
          `}
          fill={fill}
        />
      )}

      {isBottom && !isTop && (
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
      )}

      {!isTop && !isBottom && <rect x={x} y={y} width={width} height={height} fill={fill} />}

      {showDivider && (
        <line
          x1={x + 2}
          x2={x + width - 2}
          y1={y + height}
          y2={y + height}
          stroke="#FFFFFF"
          strokeWidth={3}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

export function YamazumiBarChart({ data, height = 360, yAxisLabel, maxWidth }: Props) {
  const theme = useTheme();
  const { t } = useTranslation();

  const chartData = data.map((item) => ({
    ...item,
    total: toCentiseconds(item.total),
    segments: (item.segments || []).map((segment) => ({
      ...segment,
      value: toCentiseconds(segment.value),
    })),
  }));

  const bottleneck = chartData.find((v) => v.isBottleneck)?.total ?? 0;
  const yAxisMax = Math.max(bottleneck, ...chartData.map((item) => Number(item.total || 0)), 1);

  const getMaxSegments = () => Math.max(0, ...chartData.map((d) => d.segments?.length || 0));

  const YamazumiTooltip = ({ active, payload }: any) => {
    if (!active || !payload || !payload.length) return null;

    const rowData = payload[0]?.payload;
    if (!rowData) return null;

    const orderedRows = [...(rowData.segments || [])]
      .filter((item: YamazumiSegment) => toCentiseconds(item.value) > 0)
      .reverse();

    return (
      <div
        style={{
          background: '#F2F2F2',
          padding: '12px 14px',
          borderRadius: 10,
          fontSize: 12,
          boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
          minWidth: 200,
          maxWidth: 300,
          border: '1px solid rgba(0,0,0,0.04)',
        }}
      >
        <div
          style={{
            fontWeight: 600,
            marginBottom: 8,
            color: '#666666',
            // fontSize: 14,
          }}
        >
          {t('study.graphics.yamazumi.tooltip.title') || 'Dados do posto'}
        </div>

        {orderedRows.map((row: YamazumiSegment, index: number) => (
          <div key={index} style={{ marginBottom: 8 }}>
            <div
              style={{
                color: getClassificationColor(row.classification),
                fontWeight: 500,
                lineHeight: 1.2,
              }}
            >
              {row.typeOperation}
            </div>
            <div
              style={{
                color: getClassificationColor(row.classification),
                fontWeight: 500,
                lineHeight: 1.2,
              }}
            >
              {formatCentisecondsToSSCC(toCentiseconds(row.value))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const CustomLegend = () => (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: '1.5rem',
        marginBottom: '1.5rem',
        marginTop: '-1rem',
        flexWrap: 'wrap',
      }}
    >
      {[
        { label: t('study.graphics.yamazumi.legend.av'), color: '#145A32' },
        { label: t('study.graphics.yamazumi.legend.nav'), color: '#FFD166' },
        { label: t('study.graphics.yamazumi.legend.waste'), color: '#E31B23' },
        { label: t('study.graphics.yamazumi.legend.cron'), color: '#5A5A5A' },
        { label: 'Bottleneck', color: theme.palette.error[900], dashed: true },
      ].map((item) => (
        <div
          key={item.label}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: 12,
            color: '#5D5D5D',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: item.dashed ? 'transparent' : item.color,
              border: item.dashed ? `2px dashed ${item.color}` : 'none',
              display: 'inline-block',
            }}
          />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      style={{
        width: '100%',
        maxWidth,
        height,
        position: 'relative',
      }}
    >
      {yAxisLabel && (
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 16,
            fontSize: '.75rem',
            color: theme.palette.graphs?.font || '#666666',
            zIndex: 1,
          }}
        >
          {yAxisLabel}
        </div>
      )}

      <ResponsiveContainer width="100%" height={height}>
        <BarChart
          data={chartData}
          barCategoryGap={32}
          margin={{ top: 30, right: 16, left: 16, bottom: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" axisLine={false} tickLine={false} dy={8} />

          <YAxis
            domain={[0, yAxisMax]}
            tickFormatter={formatCentisecondsToSSCC}
            axisLine={false}
            tickLine={false}
            fontSize=".75rem"
          />

          <Legend verticalAlign="top" content={<CustomLegend />} />

          <Tooltip cursor={{ fill: 'rgba(0,0,0,0.03)' }} content={<YamazumiTooltip />} />

          <ReferenceLine y={0} stroke="#BFBFBF" strokeWidth={1.2} />

          {!!bottleneck && (
            <ReferenceLine
              y={bottleneck}
              stroke={theme.palette.error[900]}
              strokeDasharray="6 6"
              strokeWidth={1.3}
            />
          )}

          {Array.from({ length: getMaxSegments() }).map((_, i) => (
            <Bar
              key={`segment-${i}`}
              stackId="a"
              barSize={100}
              dataKey={(d: YamazumiData) => toCentiseconds(d.segments?.[i]?.value)}
              shape={(props: any) => {
                const segment = props.payload?.segments?.[i];
                const classification = segment?.classification;
                const fill = getClassificationColor(classification);

                return (
                  <RoundedSegment
                    {...props}
                    fill={fill}
                    isTop={isTopOfStack(props.payload, i)}
                    isBottom={isBottomOfStack(props.payload, i)}
                    showDivider={!isBottomOfStack(props.payload, i)}
                  />
                );
              }}
            >
              {chartData.map((entry, rowIndex) => {
                const classification = entry.segments?.[i]?.classification;
                return (
                  <Cell
                    key={`cell-${rowIndex}-${i}`}
                    fill={getClassificationColor(classification)}
                  />
                );
              })}
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

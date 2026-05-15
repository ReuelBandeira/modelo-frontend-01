import { useMemo } from 'react';
import { useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import StrikeZoneIcon from '@assets/icons/zoneStrike';
import GoldenZoneIcon from '@assets/icons/zoneGolden';
import { Cell, Pie, ResponsiveContainer, PieChart as RechartsPieChart } from 'recharts';

type TChartDatum = { name: string; value: string | number };

type LegendLike = Partial<{
  aLabel: string;
  aValue: string;
  aValueTime: string;
  aValuePercentage: string;
  aValueTimePercentage: string;
  aaLabel: string;
  aaValue: string;
  aaValueTime: string;
  aaValuePercentage: string;
  aaValueTimePercentage: string;
  bLabel: string;
  bValue: string;
  bValueTime: string;
  bValuePercentage: string;
  bValueTimePercentage: string;
  cLabel: string;
  cValue: string;
  cValueTime: string;
  cValuePercentage: string;
  cValueTimePercentage: string;
  dLabel: string;
  dValue: string;
  dValueTime: string;
  dValuePercentage: string;
  dValueTimePercentage: string;
}>;

export interface IWorkZoneResponse {
  legendWorkZoneChart: LegendLike;
  workZoneChart: TChartDatum[];
}

export interface PieWorkZoneChartProps {
  data: IWorkZoneResponse;
  maxWidth?: string;
  height?: string;
  outerRadius?: number;
  mask: number;
}

const ZONES = ['A', 'AA', 'B', 'C', 'D'] as const;
type Zone = (typeof ZONES)[number];

type TLegendDetails = {
  timeFormatted: string;
  percentage: string;
};

function formatHHMMSSMillisecondsToSSCC(time: string): string {
  if (!time) return '00,00';

  const normalized = time.replace(',', '.');
  const parts = normalized.split(':');
  const secondsFloat = parseFloat(parts[parts.length - 1]);

  if (isNaN(secondsFloat)) return '00,00';

  const seconds = Math.floor(secondsFloat);
  const centiseconds = Math.floor((secondsFloat - seconds) * 100);
  const pad = (num: number, size = 2) => String(num).padStart(size, '0');

  return `${pad(seconds)},${pad(centiseconds)}`;
}

const parseLegendValue = (valueText: string): TLegendDetails => {
  if (!valueText) return { timeFormatted: '00,00', percentage: '0.00%' };

  const timeMatch = valueText.match(/Tempo:\s*([0-9:.,]+)/i);
  const percentageMatch = valueText.match(/Porcentagem\s*:?\s*([0-9.,]+%)/i);

  const rawTime = timeMatch?.[1] ?? '';
  const percentage = percentageMatch?.[1] ?? '0.00%';

  return {
    timeFormatted: formatHHMMSSMillisecondsToSSCC(rawTime),
    percentage,
  };
};

const detailsFor = (lg: LegendLike, z: Zone): TLegendDetails => {
  const key = z.toLowerCase();

  const time =
    (lg as any)?.[`${key}ValueTime`] ??
    (z === 'A' ? (lg as any)?.aValueTime : undefined) ??
    (z === 'AA' ? (lg as any)?.aaValueTime : undefined) ??
    (z === 'B' ? (lg as any)?.bValueTime : undefined) ??
    (z === 'C' ? (lg as any)?.cValueTime : undefined) ??
    (z === 'D' ? (lg as any)?.dValueTime : undefined);

  const percentage =
    (lg as any)?.[`${key}ValuePercentage`] ??
    (lg as any)?.[`${key}ValueTimePercentage`] ??
    (z === 'A' ? (lg as any)?.aValuePercentage ?? (lg as any)?.aValueTimePercentage : undefined) ??
    (z === 'AA' ? (lg as any)?.aaValuePercentage ?? (lg as any)?.aaValueTimePercentage : undefined) ??
    (z === 'B' ? (lg as any)?.bValuePercentage ?? (lg as any)?.bValueTimePercentage : undefined) ??
    (z === 'C' ? (lg as any)?.cValuePercentage ?? (lg as any)?.cValueTimePercentage : undefined) ??
    (z === 'D' ? (lg as any)?.dValuePercentage ?? (lg as any)?.dValueTimePercentage : undefined);

  if (time || percentage) {
    return {
      timeFormatted: formatHHMMSSMillisecondsToSSCC(time ?? ''),
      percentage: percentage ?? '0.00%',
    };
  }

  return parseLegendValue(val(lg, z));
};


function SideLegend({
  items,
}: {
  items: { name: string; label: string; details: TLegendDetails; color: string }[];
}) {
  const theme = useTheme();

  return (
    <div
      style={{
        marginTop: 12,
        display: 'grid',
        gridAutoFlow: 'column',
        gridTemplateRows: 'repeat(3, auto)',
        gap: '12px 24px',
        justifyContent: 'center',
      }}
    >
      {items.map((it) => (
        <div
          key={it.name}
          style={{
            display: 'flex',
            gap: 10,
            alignItems: 'flex-start',
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              marginTop: 6,
              backgroundColor: it.color,
              flex: '0 0 auto',
            }}
          />

          <div style={{ lineHeight: 1.2 }}>
            <div
              style={{
                fontWeight: 600,
                fontSize: '1rem',
                color: theme.palette.text.secondary,
              }}
            >
              <b>{it.label}</b>
            </div>

            <div
              style={{
                fontWeight: 400,
                fontSize: '1rem',
                color: theme.palette.text.secondary,
                marginTop: 4,
                whiteSpace: 'nowrap',
              }}
            >
              Tempo: <b>{it.details.timeFormatted}</b> Porcentagem : <b>{it.details.percentage}</b>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}


const RADIAN = Math.PI / 180;
function renderNameLabel({ cx, cy, midAngle, innerRadius, outerRadius, payload }: any) {
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-(midAngle ?? 0) * RADIAN);
  const y = cy + r * Math.sin(-(midAngle ?? 0) * RADIAN);
  
  return (
    <text
      x={x}
      y={y}
      fill={payload?.fill === '#ffed00' ? '#3D3D3D' : '#fff'}
      fontSize={12}
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
    >
      {payload?.name ?? ''}
    </text>
  );
}

const lbl = (lg: LegendLike, z: Zone) =>
  (lg as any)?.[`${z.toLowerCase()}Label`] ??
  (z === 'A' ? (lg as any)?.aLabel : undefined) ??
  (z === 'AA' ? (lg as any)?.aaLabel : undefined) ??
  (z === 'B' ? (lg as any)?.bLabel : undefined) ??
  (z === 'C' ? (lg as any)?.cLabel : undefined) ??
  (z === 'D' ? (lg as any)?.dLabel : undefined) ??
  z;

const val = (lg: LegendLike, z: Zone) =>
  (lg as any)?.[`${z.toLowerCase()}Value`] ??
  (z === 'A' ? (lg as any)?.aValue : undefined) ??
  (z === 'AA' ? (lg as any)?.aaValue : undefined) ??
  (z === 'B' ? (lg as any)?.bValue : undefined) ??
  (z === 'C' ? (lg as any)?.cValue : undefined) ??
  (z === 'D' ? (lg as any)?.dValue : undefined) ??
  '';

export function PieWorkZoneChart({
  data,
  maxWidth,
  height = '320px',
  outerRadius = 110,
  mask,
}: PieWorkZoneChartProps) {
  const { t } = useTranslation();
  const theme = useTheme();

  const MASK_LABELS: Record<number, string> = {
    1: t('avnav.view.maskH'),
    2: t('avnav.view.maskV'),
  };

  const COLORS: Record<Zone | 'FALLBACK', string> = {
    A: MASK_LABELS[mask] === t('avnav.view.maskH') ? '#1d71b8' : '#0A8A3C',
    AA: '#0A8A3C',
    B: '#ffed00',
    C: MASK_LABELS[mask] === t('avnav.view.maskH') ? '#f36f00' : '#e51e2a',
    D: '#e51e2a',
    FALLBACK: '#8884d8',
  };

  const colorFor = (name: string) => (COLORS as any)[name] ?? COLORS.FALLBACK;

  const chartData = useMemo(() => {
    const base = data?.workZoneChart ?? [];
    const normalized = base.map((d) => {
      const num = parseFloat(String(d.value).replace(',', '.'));
      return {
        name: d.name,
        numericValue: Number.isFinite(num) ? num : 0,
      };
    });

    const order: Record<string, number> = { A: 0, AA: 1, B: 2, C: 3, D: 4 };

    return normalized
      .filter((d) => d.numericValue >= 0)
      .sort((a, b) => (order[a.name] ?? 99) - (order[b.name] ?? 99));
  }, [data]);

  const sideLegendItems: {
    name: 'A' | 'AA' | 'B' | 'C' | 'D';
    label: any;
    details: any;
    color: any;
  }[] = (() => {
    const lg = data?.legendWorkZoneChart ?? {};
    const presentZones = chartData
      .filter((d) => d.numericValue > 0)
      .map((d) => d.name)
      .filter(Boolean) as (
      | 'A'
      | 'AA'
      | 'B'
      | 'C'
      | 'D'
    )[];

    return presentZones.map((z) => ({
      name: z,
      label: lbl(lg, z),
      details: detailsFor(lg, z),
      color: colorFor(z),
    }));
  })();

  if (!chartData.length) {
    return (
      <div
        style={{
          width: '100%',
          maxWidth,
          height,
          minHeight: 240,
          display: 'grid',
          placeItems: 'left',
        }}
      >
        <span style={{ color: theme.palette.text.secondary, fontSize: 14 }}>
          {t('avnav.analysis.nodata')}
        </span>
      </div>
    );
  }
  
  const maskLabel = MASK_LABELS[mask] ?? `Máscara ${mask}`;

  const leftDonutWidth = 200;
  const leftDonutSize = 200;

  return (
    <div
      style={{
        width: '100%',
        maxWidth,
        height,
        minHeight: 220,
        display: 'grid',
        gridTemplateColumns: `${leftDonutWidth}px 1fr`,
        gridTemplateRows: '1fr auto',
        gap: 12,
        alignItems: 'center',
        justifyItems: 'start',
      }}
    >
      <div
        style={{
          width: leftDonutWidth,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          flexDirection: 'column',
        }}
      >
        <div style={{ width: leftDonutSize, height: leftDonutSize, position: 'relative' }}>
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: '#5b3a1a',
              zIndex: 1,
              boxShadow: '0 0 0 8px rgba(255,255,255,0.06) inset',
            }}
          />

          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 2,
              pointerEvents: 'none',
              width: leftDonutSize,
              height: leftDonutSize,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {mask === 1 ? (
              <div style={{ width: leftDonutSize * 0.92, height: leftDonutSize * 0.92 }}>
                <GoldenZoneIcon />
              </div>
            ) : (
              <div style={{ width: leftDonutSize * 0.92, height: leftDonutSize * 0.92 }}>
                <StrikeZoneIcon />
              </div>
            )}
          </div>
        </div>

        {/* Label da máscara abaixo do donut */}
        <div style={{ marginTop: 12, textAlign: 'center', width: '100%' }}>
          <div
            style={{
              fontSize: 16,
              fontWeight:600,
              color: theme.palette.text.secondary,
            }}
          >
            {maskLabel}
          </div>
        </div>
      </div>

      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ width: '100%', height: '100%', minHeight: 160 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RechartsPieChart>
              <Pie
                data={chartData}
                dataKey="numericValue"
                nameKey="name"
                cx="40%"
                cy="50%"
                outerRadius={outerRadius-10}
                stroke="none"
                labelLine={false}
                label={renderNameLabel}
                isAnimationActive={false}
                style={{ pointerEvents: 'none' }}
                minAngle={5}
              >
                {chartData.map((entry) => (
                  <Cell key={`center-${entry.name}`} fill={colorFor(entry.name)} />
                ))}
              </Pie>
            </RechartsPieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <SideLegend items={sideLegendItems} />
     
    </div>
  );
}

export default PieWorkZoneChart;

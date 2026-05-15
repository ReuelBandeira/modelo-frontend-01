import { useMemo } from 'react';
import { useTheme } from '@mui/material';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import type { IStudyItemSummaryResponse, TChartDatum } from '@/interfaces/AvNav/IAnalysis';
import { useTranslation } from 'react-i18next';

export interface PieDistributionChartProps {
  data: IStudyItemSummaryResponse;
  maxWidth?: string;
  height?: string;
  outerRadius?: number;
  innerRadiusOffset?: number;
  tooltipTitle?: string;
  onSliceClick?: (sliceName: string) => void;
}

function formatHHMMSSMillisecondsToSSCC(time: string): string {
      if (!time) return '00,00';

      const normalized = time.replace(',', '.');
      const parts = normalized.split(':');

      const secondsFloat = parseFloat(parts[parts.length - 1]);

      if (isNaN(secondsFloat)) return '00.00';

      const seconds = Math.floor(secondsFloat);
      const centiseconds = Math.floor((secondsFloat - seconds) * 100);

      const pad = (num: number, size = 2) => String(num).padStart(size, '0');

      return `${pad(seconds)},${pad(centiseconds)}`;
}



const legendLabelFor = (name: string, d: IStudyItemSummaryResponse) =>
  name === 'AV' 
    ? d.legendDistributionChart.avLabel
    : name === 'NAV' 
      ? d.legendDistributionChart.navLabel
      : name === 'WASTE' 
        ? d.legendDistributionChart.wasteLabel
        : name;

type TLegendDetails = {
  timeFormatted: string;
  percentage: string;
};

const buildLegendDetails = (time: string, percentage: string): TLegendDetails => {

  const timeFormatted = formatHHMMSSMillisecondsToSSCC(time);

  return { timeFormatted, percentage };
};

const legendDetailsFor = (name: string, d: IStudyItemSummaryResponse) =>
  name === 'AV'
    ? buildLegendDetails(
        d.legendDistributionChart.avValueTime,
        d.legendDistributionChart.avValueTimePercentage
      )
    : name === 'NAV'
      ? buildLegendDetails(
          d.legendDistributionChart.navValueTime,
          d.legendDistributionChart.navValueTimePercentage
        )
      : name === 'WASTE'
        ? buildLegendDetails(
            d.legendDistributionChart.wasteValueTime,
            d.legendDistributionChart.wasteValuePercentage
          )
        : { timeFormatted: '', percentage: '' };

//const RADIAN = Math.PI / 180;
// function renderPercentLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent,name }: any) {
//    if (!percent || percent === 0) return null;
//   const OFFSET = 0.30;
//   const r = innerRadius + (outerRadius - innerRadius) * OFFSET;
//   const x = cx + r * Math.cos(-(midAngle ?? 0) * RADIAN);
//   const y = cy + r * Math.sin(-(midAngle ?? 0) * RADIAN);
//   const pct = (percent ?? 0) * 100;
//   const text = `${pct.toFixed(2).replace('.', ',')}%`;

 
//   return (
//     <text
//       x={x}
//       y={y}
//       fill={ name === "NAV" ? "##3D3D3D" : "#fff"}
//       fontSize={12}
//       textAnchor={x > cx ? 'start' : 'end'}
//       dominantBaseline="central"
//     >
//       {text}
//     </text>
//   );
// }




function SideLegend({
  items,
  width = 150,
}: {
  items: { name: string; label: string; details: TLegendDetails; color: string }[];
  width?: number;
}) {
  const theme = useTheme();


  return (
    <div
      style={{
        width,
        minWidth: width,
        maxWidth: width,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        alignSelf: 'center',
        marginTop: '6rem',
        marginLeft: '1rem',
        marginRight: 'auto',
        
      }}
    >
      
      {items.map((it) => (
        <div key={it.name} style={{ display: 'flex', gap: 10 }}>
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
          <div>
            <div
              style={{
                fontWeight: 500,
                fontSize: '1rem',
                color: theme.palette.text.secondary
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
                whiteSpace: 'nowrap'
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



export function PieDistributionChart({
  data,
  maxWidth,
  height = '320px',
  outerRadius = 110,
}: PieDistributionChartProps) {
  const theme = useTheme();
  const {t} = useTranslation()

  const COLORS = {
  AV: theme.palette.graphs.chunkAv,
  NAV: theme.palette.graphs.chunkNav,
  WASTE: theme.palette.graphs.chunkWaste,
  FALLBACK: theme.palette.graphs.fallback,
} as const;

type SliceKey = 'AV' | 'NAV' | 'WASTE';
const colorFor = (name: string) => COLORS[name as SliceKey] ?? COLORS.FALLBACK;

  const chartData: (TChartDatum & { numericValue: number })[] = useMemo(() => {
    const base = data?.distributionChart ?? [];

    const normalized = base.map((d) => {
      const num = parseFloat(String(d.value).replace(',', '.'));
      return {
        ...d,
        numericValue: Number.isFinite(num) ? num : 0,
      };
    });

    const order = { AV: 0, NAV: 1, WASTE: 2 } as Record<string, number>;
    return normalized
      .filter((d) => d.numericValue >= 0)
      .sort((a, b) => (order[a.name] ?? 99) - (order[b.name] ?? 99));
  }, [data]);





  const sideLegendItems = 
      chartData.filter((d) => d.numericValue > 0)
      .map((d) => ({
        name: d.name,
        label: legendLabelFor(d.name, data),
        details: legendDetailsFor(d.name, data),
        color: colorFor(d.name),
      }));


  if (!chartData.length) {
    return (
      <div
        style={{
          width: '100%',
          maxWidth,
          height,
          minHeight: 240,
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <span style={{ color: theme.palette.text.secondary, fontSize: 14 }}>
          {t('avnav.analysis.nodata')}
        </span>
      </div>
    );
  }

  
  
  const filterChartData = chartData
  .filter(dataGraph => dataGraph.value > 0)  
  .map((dataGraph) => ({
    name: dataGraph.name,
    value: dataGraph.value,
    numericValue: dataGraph.numericValue
    
  }));
  
  //const minValue = Math.min(...chartData.map(d => d.numericValue))
  //const isSmallest = value === minValue;
  //const shouldRotate = name === 'NAV' && isSmallest;
  
  //  const labelCustomized = (props: any) => {
  //    const { cx, cy, midAngle, innerRadius, outerRadius, percent, name } = props;

  //    const RADIAN = Math.PI / 180;
  //    const radius  = innerRadius + (outerRadius -  innerRadius) * 0.5;
  //    const x = cx + radius * Math.cos(-midAngle * RADIAN);
  //    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    

  //    return (
  //     <text
  //       x={x}
  //       y={y}
  //       fill={ name === "NAV" ? "##3D3D3D" : "#fff"}
  //       textAnchor="middle"
  //       dominantBaseline="central"
  //       fontSize="12"
  //       //transform={shouldRotate ? `rotate(${-midAngle + 90}, ${x}, ${y})` : ""}
  //     >

  //       {`${(percent * 100).toFixed(2).replace('.', ',')}%`}
  //     </text>
  //    )

  // }

  const labelCustomized = (props: any) => {
  const { cx, cy, midAngle, innerRadius, outerRadius, percent, name, fill } = props;

  const RADIAN = Math.PI / 180;
  
  //  limite de 5%. Se for menor que isso, vai para fora.
  const isSmall = percent < 0.10; 

  // Se for pequeno, jogamos o texto mais para fora (outerRadius + 25)
  // Se for grande, mantemos no meio (média entre inner e outer)
  const radius = isSmall 
    ? outerRadius + 25 
    : innerRadius + (outerRadius - innerRadius) * 0.5;

  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  // Coordenadas para a linha (apenas se for pequeno)
  const xLineStart = cx + outerRadius * Math.cos(-midAngle * RADIAN);
  const yLineStart = cy + outerRadius * Math.sin(-midAngle * RADIAN);
  const xLineEnd = cx + (outerRadius + 25) * Math.cos(-midAngle * RADIAN);
  const yLineEnd = cy + (outerRadius + 25) * Math.sin(-midAngle * RADIAN);

  const textAnchor = isSmall ? (x > cx ? 'start' : 'end') : 'middle';
  const textColor = isSmall ? theme.palette.text.primary : (name === "NAV" ? "#3D3D3D" : "#fff");

  return (
    <g>
      {isSmall && (
        <path
          d={`M${xLineStart},${yLineStart}L${xLineEnd},${yLineEnd}`}
          stroke={fill} 
          fill="none"
          strokeWidth={1}
        />
      )}
      <text
        x={x}
        y={y}
        fill={textColor}
        textAnchor={textAnchor}
        dominantBaseline="central"
        fontSize="12"
        fontWeight={isSmall ? 600 : 400}
      >
        {`${(percent * 100).toFixed(2).replace('.', ',')}%`}
      </text>
    </g>
  );
};

  return (
    <div
      style={{
        width: '100%',
        maxWidth,
        height,
        minHeight: 220,
        display: 'grid',
        gridTemplateRows: "minmax(120px, 0.9fr) 80px",
        gap: 12
      }}
    >
      <div style={{ width: '100%', height: '100%', position: 'relative'}}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={filterChartData}
              dataKey="numericValue"
              nameKey="name"
              cx="30%" 
              cy="50%"
              outerRadius={outerRadius-10}
              stroke="none"
              labelLine={false}
              label={labelCustomized}
              isAnimationActive={false}
              style={{ pointerEvents: 'none' }}
              minAngle={5}
            >
              {filterChartData.map((entry) => (
                <Cell key={entry.name} fill={colorFor(entry.name)} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <SideLegend items={sideLegendItems} />
    </div>
  );
}

export default PieDistributionChart;

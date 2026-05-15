import { useTheme } from '@mui/material';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface YamazumiPieProps {
  data: {
    av?: number | null;
    nav?: number | null;
    waste?: number | null;
  };
}

const COLORS = {
  av: '#145A32',
  nav: '#FFD166',
  waste: '#E31B23',
};

const RADIAN = Math.PI / 180;

export function YamazumiPie({ data }: YamazumiPieProps) {
  const theme = useTheme();

  const renderLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
    payload,
    fill,
  }: any) => {
    const isSmall = percent < 0.15;
    const radius = isSmall ? outerRadius + 18 : innerRadius + (outerRadius - innerRadius) * 0.55;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    const xLineStart = cx + outerRadius * Math.cos(-midAngle * RADIAN);
    const yLineStart = cy + outerRadius * Math.sin(-midAngle * RADIAN);

    const textColor = isSmall
      ? theme.palette?.text?.primary
      : payload?.name === 'NAV'
        ? '#070707'
        : '#fff';

    return (
      <g>
        {isSmall && (
          <path
            d={`M${xLineStart},${yLineStart}L${x},${y}`}
            stroke={fill}
            strokeWidth={1}
            fill="none"
          />
        )}
        <text
          x={x}
          y={y}
          fill={textColor}
          textAnchor={isSmall ? (x > cx ? 'start' : 'end') : 'middle'}
          dominantBaseline="central"
          fontSize={10}
        >
          {`${(percent * 100).toFixed(2).replace('.', ',')}%`}
        </text>
      </g>
    );
  };

  const pieData = [
    data.av != null &&
      data.av > 0 && {
        name: 'AV',
        value: data.av,
        color: COLORS.av,
      },
    data.nav != null &&
      data.nav > 0 && {
        name: 'NAV',
        value: data.nav,
        color: COLORS.nav,
      },
    data.waste != null &&
      data.waste > 0 && {
        name: 'Waste',
        value: data.waste,
        color: COLORS.waste,
      },
  ].filter(Boolean) as { name: string; value: number; color: string }[];

  if (!pieData.length) return null;

  return (
    <div
      style={{
        width: 210,
        height: 210,
        borderRadius: 8,
        // boxShadow: '0 0 0 1px #eee',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={pieData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={55}
            stroke="none"
            labelLine={false}
            label={renderLabel}
            isAnimationActive={false}
            minAngle={30}
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

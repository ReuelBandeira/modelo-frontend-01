import {
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Legend,
  BarChart,
} from 'recharts';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
interface Props {
  data: { name: string; value: number }[];
  maxWidth?: string;
  height?: string;
}
import * as Styles from './styles'

export function ComposedPositiveAndNegativeBarChart({ 
  data, 
  maxWidth,
  height = '400px', 
  }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const axisColor = theme.palette.graphs.font;

  const customLegendPayload = [
    { value: t('dashboard.cards.amplitude.limit'), type: 'line' as const, color: 'red', id: t('dashboard.cards.amplitude.limit') },
    { value: t('dashboard.cards.amplitude.average'), type: 'line' as const, color: '#2EC4B6', id: t('dashboard.cards.amplitude.average') }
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
            <li
              key={entry.id}
              style={{ display: 'flex', alignItems: 'center' }}
            >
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
          <div>{label}</div>
          <div style={{ color: '#114FB5' }}>{(payload[0].value).toFixed(2)}</div>
        </div>
      );
    }
    return null;
  };


  return (
    <div style={{ width: '100%', maxWidth: maxWidth, height: height, position: 'relative' }}>
      <Styles.StyledDiv>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" fill='transparent' />
          <XAxis
            dataKey="name"
            label={{
              value: t('dashboard.cards.amplitude.xAxis'),
              position: 'insideBottomRight',
              style: {
                fontSize: '0.75rem',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
              },
            }}
            tick={{ dy: 10, dx: -5 }}
            fontSize={'1rem'}
            fontFamily="'Inter', sans-serif"
            fontWeight={400}
            tickLine={false}
            axisLine={{ stroke: 'transparent' }}
            style={{
              fill: axisColor
            }}
          />
          <YAxis
            label={{
              value: t('dashboard.cards.amplitude.yAxis'),
              angle: 0,
              position: 'top',
              offset: 35,
              dx: 10,
              style: { fill: axisColor, fontSize: '.75rem' }
            }}
            style={{
              fill: axisColor
            }}
            axisLine={false}
            domain={['auto', 'auto']}
            tickFormatter={(val) => (val > 0 ? `+${val}` : val)}
            tick={{ dy: 10 }}
            fontSize={'.75rem'}
            fontFamily="'Inter', sans-serif"
            fontWeight={400}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={false} shared={false}/>
         <Legend
            verticalAlign="top"
            align="right"
            content={<CustomLegend />}
            payload={customLegendPayload}
          />

          <ReferenceLine y={0} stroke="#2EC4B6" strokeWidth={2} ifOverflow="extendDomain" fill="transparent" />
          <ReferenceLine y={1.5} stroke="red" strokeDasharray="3 3" ifOverflow="extendDomain" fill="transparent" />
          <ReferenceLine y={-1.5} stroke="red" strokeDasharray="3 3" ifOverflow="extendDomain" fill="transparent" />
          <Bar dataKey="value" fill="#114FB5" radius={[8, 8, 8, 8]} barSize={118} activeBar={false} />
        </BarChart>
      </ResponsiveContainer>
      </Styles.StyledDiv>
    </div>
  );
}
